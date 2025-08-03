const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Applicant = require('../models/Applicant');

describe('Applicant API', () => {
  beforeAll(async () => {
    // Disconnect any existing connections
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    
    // Connect to test database
    await mongoose.connect(process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/volunteer-app-test');
  });

  afterAll(async () => {
    // Clean up and disconnect
    await Applicant.deleteMany({});
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    // Clear database before each test
    await Applicant.deleteMany({});
  });

  describe('POST /api/applicants', () => {
    it('should create a new applicant', async () => {
      const applicantData = {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Intern'
      };

      const response = await request(app)
        .post('/api/applicants')
        .send(applicantData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(applicantData.name);
      expect(response.body.data.email).toBe(applicantData.email);
      expect(response.body.data.role).toBe(applicantData.role);
    });

    it('should reject duplicate email', async () => {
      const applicantData = {
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Intern'
      };

      // Create first applicant
      await request(app)
        .post('/api/applicants')
        .send(applicantData)
        .expect(201);

      // Try to create second applicant with same email
      const response = await request(app)
        .post('/api/applicants')
        .send(applicantData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('already exists');
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/applicants')
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/applicants', () => {
    it('should return all applicants', async () => {
      // Create test applicants
      const applicants = [
        { name: 'John Doe', email: 'john@example.com', role: 'Intern' },
        { name: 'Jane Smith', email: 'jane@example.com', role: 'Volunteer' }
      ];

      for (const applicant of applicants) {
        await request(app)
          .post('/api/applicants')
          .send(applicant);
      }

      const response = await request(app)
        .get('/api/applicants')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
    });
  });
}); 