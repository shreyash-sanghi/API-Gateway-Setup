import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

export class envProvider {
  static PORT = process.env.PORT || 3000;
  static USER_SERVICE = process.env.USER_SERVICE;

  static CREATE_URL_SERVERS = process.env.CREATE_URL_SERVERS.split(",");
  static GET_URL_SERVERS = process.env.GET_URL_SERVERS.split(",");
}
