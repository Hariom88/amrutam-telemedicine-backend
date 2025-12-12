import { getDoctors, getDoctorById } from '../src/doctor.controller';
import { pool } from '../src/db';

jest.mock('../src/db', () => ({
    pool: {
        query: jest.fn(),
    },
}));

describe('Doctor Controller', () => {
    let mockRequest: any;
    let mockResponse: any;

    beforeEach(() => {
        mockRequest = {};
        mockResponse = {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
        };
    });

    describe('getDoctors', () => {
        it('should return a list of doctors', async () => {
            mockRequest.query = {};
            (pool.query as jest.Mock).mockResolvedValue({
                rows: [{ id: 1, name: 'Dr. Smith' }],
            });

            await getDoctors(mockRequest, mockResponse);

            expect(pool.query).toHaveBeenCalled();
            expect(mockResponse.json).toHaveBeenCalledWith([{ id: 1, name: 'Dr. Smith' }]);
        });
    });
});
