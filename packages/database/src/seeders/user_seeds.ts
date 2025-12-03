import { db } from "../client"
import { courses, enrollments, userTable } from "../schema"
import { hash } from 'argon2'
import { fakerPT_BR as faker } from '@faker-js/faker'

async function seed() {
  const passwordHash = await hash('123456')

  const userValues = [
    {
      tid: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      passwordHash: passwordHash,
      role: 'user' as const,
    },
    {
      tid: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      passwordHash: passwordHash,
      role: 'user' as const,
    },
    {
      tid: faker.string.uuid(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      passwordHash: passwordHash,
      role: 'user' as const,
    },
  ];
  const usersInsert = await db.insert(userTable).values(userValues).returning();
  const coursesInsert = await db.insert(courses).values([
    { title: faker.lorem.words(4) },
    { title: faker.lorem.words(4) },
  ]).returning();

  if (
    Array.isArray(usersInsert) && usersInsert.length >= 3 &&
    Array.isArray(coursesInsert) && coursesInsert.length >= 2 &&
    usersInsert[0]?.id && usersInsert[1]?.id && usersInsert[2]?.id &&
    coursesInsert[0]?.id && coursesInsert[1]?.id
  ) {
    await db.insert(enrollments).values([
      { courseId: coursesInsert[0].id, userId: usersInsert[0].id },
      { courseId: coursesInsert[0].id, userId: usersInsert[1].id },
      { courseId: coursesInsert[1].id, userId: usersInsert[2].id },
    ]);
  }
}

seed()
