export {};

jest.mock('next/server', () => ({
  NextResponse: {
    json: (data: unknown, init?: { status?: number }) => ({
      status: init?.status ?? 200,
      json: async () => data,
    }),
  },
}));

jest.mock('@/lib/auth/centurion', () => ({
  requireCenturionAction: jest.fn(),
  centurionAuthorizationResponse: (error: unknown) => {
    const status = (error as { status?: number } | null)?.status;
    if (status === 401 || status === 403) {
      return { status, json: async () => ({ success: false, error: (error as Error).message }) };
    }
    return null;
  },
}));

const returning = jest.fn();
jest.mock('@/db', () => ({
  db: { delete: jest.fn(() => ({ where: jest.fn(() => ({ returning })) })) },
}));
jest.mock('@/db/schema', () => ({ audits: { id: 'audits.id' } }));

const { DELETE } = require('../route');
const { requireCenturionAction } = require('@/lib/auth/centurion');

const auditId = '11111111-1111-4111-8111-111111111111';
const call = (id: string) => DELETE({} as never, { params: Promise.resolve({ id }) });

describe('DELETE /api/centurion/audits/[id]', () => {
  beforeEach(() => jest.clearAllMocks());

  it('requires the admin-only delete_audits action', async () => {
    requireCenturionAction.mockRejectedValue(Object.assign(new Error('Forbidden'), { status: 403 }));
    const response = await call(auditId);
    expect(requireCenturionAction).toHaveBeenCalledWith('delete_audits');
    expect(response.status).toBe(403);
  });

  it('rejects a non-uuid id without touching the db', async () => {
    requireCenturionAction.mockResolvedValue({ userId: 'admin' });
    const response = await call('not-a-uuid');
    expect(response.status).toBe(400);
    expect(returning).not.toHaveBeenCalled();
  });

  it('404s when the audit does not exist', async () => {
    requireCenturionAction.mockResolvedValue({ userId: 'admin' });
    returning.mockResolvedValue([]);
    const response = await call(auditId);
    expect(response.status).toBe(404);
  });

  it('deletes exactly the named audit', async () => {
    requireCenturionAction.mockResolvedValue({ userId: 'admin' });
    returning.mockResolvedValue([{ id: auditId }]);
    const response = await call(auditId);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ success: true, id: auditId });
  });
});
