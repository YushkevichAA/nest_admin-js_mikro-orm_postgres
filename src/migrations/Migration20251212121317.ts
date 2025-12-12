import { Migration } from '@mikro-orm/migrations';

export class Migration20251212121317 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "base_entity" ("uuid" uuid not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, constraint "base_entity_pkey" primary key ("uuid"));`);

    this.addSql(`create table "user" ("uuid" uuid not null, "id" serial not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, "full_name" varchar(255) not null, "email" varchar(255) not null, "password" varchar(255) not null, constraint "user_pkey" primary key ("uuid", "id"));`);
  }

}
