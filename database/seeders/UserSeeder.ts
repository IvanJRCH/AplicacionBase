import { Seeder } from "@bunnykit/orm";
import User from "../models/User";

export default class UserSeeder extends Seeder {
  async run() {
    await User.create({ name: "user 1" });
    await User.create({ name: "user 2" });
    await User.create({ name: "user 3" });
  }
}
