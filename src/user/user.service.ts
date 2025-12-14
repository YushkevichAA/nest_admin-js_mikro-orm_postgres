import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRepository } from './user.repository';
import { EntityManager, wrap } from '@mikro-orm/core';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly em: EntityManager,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { fullName, email, password } = createUserDto;

    const exists = await this.userRepository.count({
      $or: [{ fullName }, { email }],
    });

    if (exists > 0) return 'user is exest';

    const user = new User(fullName, email, password);

    this.em.persist(user);
    await this.em.flush();

    return this.userRO(user);
  }

  async findAll() {
    return await this.userRepository.findAll();
  }

  async findOne(id: string) {
    return await this.userRepository.findOne(id);
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = this.em.getReference(User, id);
    wrap(user).assign(updateUserDto);

    await this.em.flush();
    return user;
  }

  async remove(id: string) {
    const exists = await this.userRepository.count(id);
    if (exists === 0) return 'user not found';

    await this.userRepository.nativeDelete(id);
    return `This action removes a #${id} user`;
  }

  userRO(user: User) {
    const { fullName, email } = user;
    return { fullName, email };
  }
}
