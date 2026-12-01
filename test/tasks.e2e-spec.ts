import { Test } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import request from "supertest";
import { randomUUID } from "crypto";
import { AppModule } from "../src/app.module";
import { describe, it, beforeAll, afterAll, expect } from "@jest/globals";

describe("Tasks (e2e)", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();
  });
  afterAll(async () => {
    await app.close();
  });

  it("GET /tasks tanpa token menghasilkan 401", async () => {
    await request(app.getHttpServer()).get("/tasks").expect(401);
  });

  it("register lalu GET /tasks mengembalikan array", async () => {
    const res = await request(app.getHttpServer())
      .post("/auth/register")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ email, password })
      .expect(201);

      const token = reg.body,accessToken
      const res = await request(app.getHttpServer())
      .get("/task")
      .set("Authorization", `Bearer ${token}`)
      expect(res.status).toBe(200);
      expect (Array.isArray(res.body)).toBe(true)
  });
});
