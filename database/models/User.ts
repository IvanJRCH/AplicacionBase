import { Model } from "@bunnykit/orm";

interface UserAttributes {
  id: number;
  created_at: string;
  updated_at: string;
}

// Nota: hay que agregar default cuando se crea con bun start make:model User
export default class User extends Model.define<UserAttributes>("users") {}
