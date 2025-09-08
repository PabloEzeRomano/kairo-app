import { PrismaClient, TaskPriority, HabitFrequency } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Check if any users exist
  const existingUsers = await prisma.user.count();
  const premiumUsers = await prisma.user.count({
    where: { isPremium: true },
  });

  if (existingUsers === 0) {
    console.log('👤 Creating test user...');

    // Hash the password
    const hashedPassword = await bcrypt.hash('kairo123', 10);

    // Create test user
    const testUser = await prisma.user.create({
      data: {
        email: 'test@kairo.app',
        name: 'Test User',
        password: hashedPassword,
        isPremium: false,
      },
    });

    console.log(`✅ Created user: ${testUser.email}`);

    // Create sample tasks
    console.log('📝 Creating sample tasks...');

    const task1 = await prisma.task.create({
      data: {
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the new feature',
        priority: TaskPriority.HIGH,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        userId: testUser.id,
      },
    });

    const task2 = await prisma.task.create({
      data: {
        title: 'Review code changes',
        description: 'Review and approve pending pull requests',
        priority: TaskPriority.MEDIUM,
        completed: true,
        userId: testUser.id,
      },
    });

    console.log(`✅ Created tasks: ${task1.title}, ${task2.title}`);

    // Create sample habit
    console.log('🎯 Creating sample habit...');

    const habit = await prisma.habit.create({
      data: {
        title: 'Drink 8 glasses of water',
        description: 'Stay hydrated throughout the day',
        frequency: HabitFrequency.DAILY,
        userId: testUser.id,
      },
    });

    console.log(`✅ Created habit: ${habit.title}`);

    // Create some habit logs for the past few days
    console.log('📊 Creating sample habit logs...');

    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

    // Set time to start of day for consistent date comparison
    [today, yesterday, twoDaysAgo].forEach(date => {
      date.setHours(0, 0, 0, 0);
    });

    await prisma.habitLog.createMany({
      data: [
        {
          habitId: habit.id,
          date: today,
          completed: true,
        },
        {
          habitId: habit.id,
          date: yesterday,
          completed: true,
        },
        {
          habitId: habit.id,
          date: twoDaysAgo,
          completed: false,
        },
      ],
    });

    console.log('✅ Created habit logs for the past 3 days');

    // Create a sample focus session
    console.log('⏱️ Creating sample focus session...');

    const focusSession = await prisma.focusSession.create({
      data: {
        userId: testUser.id,
        taskId: task1.id,
        startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        endedAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000), // 1.5 hours ago
        durationSec: 30 * 60, // 30 minutes
        notes: 'Focused on documentation structure',
      },
    });

    console.log(`✅ Created focus session: ${focusSession.id}`);

    // Create a sample reward (if user becomes premium)
    console.log('🏆 Creating sample reward...');

    const reward = await prisma.reward.create({
      data: {
        userId: testUser.id,
        title: 'First focus session completed',
        points: 50,
        meta: {
          category: 'focus',
          milestone: 'first_session',
        },
      },
    });

    console.log(`✅ Created reward: ${reward.title}`);

    console.log('🎉 Seed completed successfully!');
    console.log('\n📋 Test User Credentials:');
    console.log('Email: test@kairo.app');
    console.log('Password: kairo123');
    console.log('Premium: false');

  } else if (existingUsers === 1 && premiumUsers === 0) {
    console.log('👑 Creating premium user...');

    // Hash the password
    const hashedPassword = await bcrypt.hash('premium123', 10);

    // Create premium user
    const premiumUser = await prisma.user.create({
      data: {
        email: 'premium@kairo.app',
        name: 'Premium User',
        password: hashedPassword,
        isPremium: true,
      },
    });

    console.log(`✅ Created premium user: ${premiumUser.email}`);

    // Create some sample data for the premium user
    console.log('📝 Creating sample tasks for premium user...');

    const premiumTask1 = await prisma.task.create({
      data: {
        title: 'Premium feature development',
        description: 'Implement advanced analytics features',
        priority: TaskPriority.URGENT,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        userId: premiumUser.id,
      },
    });

    const premiumTask2 = await prisma.task.create({
      data: {
        title: 'Code review and testing',
        description: 'Review analytics implementation and write tests',
        priority: TaskPriority.HIGH,
        completed: true,
        userId: premiumUser.id,
      },
    });

    console.log(`✅ Created premium tasks: ${premiumTask1.title}, ${premiumTask2.title}`);

    // Create premium habit
    console.log('🎯 Creating premium habit...');

    const premiumHabit = await prisma.habit.create({
      data: {
        title: 'Daily code review',
        description: 'Review at least 3 pull requests daily',
        frequency: HabitFrequency.DAILY,
        userId: premiumUser.id,
      },
    });

    console.log(`✅ Created premium habit: ${premiumHabit.title}`);

    // Create habit logs for the past week to show streak
    console.log('📊 Creating premium habit logs...');

    const today = new Date();
    const habitLogs = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      date.setHours(0, 0, 0, 0);

      habitLogs.push({
        habitId: premiumHabit.id,
        date: date,
        completed: i < 5, // Complete for last 5 days, miss 2 days
      });
    }

    await prisma.habitLog.createMany({
      data: habitLogs,
    });

    console.log('✅ Created habit logs for the past week');

    // Create focus sessions for analytics
    console.log('⏱️ Creating premium focus sessions...');

    const focusSessions = [];
    for (let i = 0; i < 5; i++) {
      const startTime = new Date(Date.now() - (i + 1) * 24 * 60 * 60 * 1000); // i+1 days ago
      const endTime = new Date(startTime.getTime() + 45 * 60 * 1000); // 45 minutes later

      focusSessions.push({
        userId: premiumUser.id,
        taskId: i % 2 === 0 ? premiumTask1.id : premiumTask2.id,
        startedAt: startTime,
        endedAt: endTime,
        durationSec: 45 * 60, // 45 minutes
        notes: `Focus session ${i + 1} - Deep work on analytics`,
      });
    }

    await prisma.focusSession.createMany({
      data: focusSessions,
    });

    console.log('✅ Created 5 focus sessions for analytics');

    // Create some rewards for the premium user
    console.log('🏆 Creating premium rewards...');

    const premiumRewards = [
      {
        title: '7-day coding streak',
        points: 100,
        meta: { category: 'streak', milestone: '7_days' },
      },
      {
        title: 'Task completed: Premium feature development',
        points: 8,
        meta: { taskId: premiumTask1.id, type: 'task_completion' },
      },
      {
        title: 'Focus session master',
        points: 50,
        meta: { category: 'focus', achievement: 'multiple_sessions' },
      },
    ];

    await prisma.reward.createMany({
      data: premiumRewards.map(reward => ({
        ...reward,
        userId: premiumUser.id,
      })),
    });

    console.log('✅ Created premium rewards');

    console.log('🎉 Premium user seed completed successfully!');
    console.log('\n📋 Premium User Credentials:');
    console.log('Email: premium@kairo.app');
    console.log('Password: premium123');
    console.log('Premium: true');
    console.log('\n💡 This user has sample data for testing analytics features!');

  } else {
    console.log('ℹ️ Users already exist, skipping seed...');
  }
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:');
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
