import { Test } from "@nestjs/testing";
import { NotFoundException } from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { PrismaService } from "../prisma/prisma.service";
import { jest, describe, beforeEach, it, expect } from "@jest/globals";

describe("TasksService", () => {
  let service: TasksService;

  const prismaMock = {
    task: { findUnique: jest.fn<any>(), delete: jest.fn<any>() },
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  it("findOne melempar NotFoundException jika task tidak ditemukan", async () => {
    prismaMock.task.findUnique.mockResolvedValue(null);
    await expect(service.findOne("x")).rejects.toThrow(NotFoundException);
  });
  it("mengembalikan task jika ditemukan", async () => {
    prismaMock.task.findUnique.mockResolvedValue({ id: "1", title: "Belajar" });
    const result = await service.findOne("1");
    expect(result.title).toBe("Belajar");
    expect(prismaMock.task.findUnique).toHaveBeenCalledWith({
      where: { id: "1" },
    }); // baris 5
  });
});
