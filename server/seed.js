import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "test@test.com" },
    update: {},
    create: { email: "test@test.com", passwordHash: "1234", role: "student" }
  });

  const course = await prisma.course.create({
    data: {
      title: "Парикмахерский курс",
      description: "Основы профессии",
      lessons: {
        create: [
          { title: "История парикмахерского дела", order: 1 },
          { title: "Инструменты", order: 2 },
          { title: "Безопасность", order: 3 }
        ]
      }
    }
  });

  await prisma.userCourseAccess.create({
    data: { userId: user.id, courseId: course.id, source: "manual" }
  });

  console.log("Seed done");
}

main().finally(() => prisma.$disconnect());
