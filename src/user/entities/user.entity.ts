import { Entity, EntityRepositoryType, Property } from '@mikro-orm/core';
import { BaseEntity } from './../../common/entities/base.entity';
import { UserRepository } from '../user.repository';

@Entity({ repository: () => UserRepository })
export class User extends BaseEntity {
  [EntityRepositoryType]?: UserRepository;

  @Property()
  fullName!: string;

  @Property()
  email!: string;

  @Property()
  password!: string;

  constructor(fullName: string, email: string, password: string) {
    super();
    this.fullName = fullName;
    this.email = email;
    this.password = password;
  }
}
