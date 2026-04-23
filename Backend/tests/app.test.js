import request from "supertest";
import app from "../server.js"; // make sure you export app

describe("GET /", () => {
  it("should return 200", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
  });
});