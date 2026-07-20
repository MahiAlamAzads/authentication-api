import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";
import type { UserPayload } from "../../types/express.js";

class JwtService {
  private readonly secretKey: string;
  private readonly expiresIn: string;

  constructor() {
    this.secretKey =
      process.env.JWT_SECRET || "FGSkjdhjd493hjdHFJDSJKFDKSFKnjnJDRUIFNCF45";
    this.expiresIn = process.env.JWT_EXPIRES_IN || "1d";
  }

  public generateToken(payload: UserPayload): string {
    return jwt.sign(payload, this.secretKey, {
      expiresIn: this.expiresIn as SignOptions["expiresIn"],
    });
  }

  public verifyToken(token: string): UserPayload {
    const decoded = jwt.verify(token, this.secretKey, {
      algorithms: ["HS256"],
    });
    console.log(decoded);
    return decoded as UserPayload;
  }
}

const jwtService = new JwtService();

export { jwtService };