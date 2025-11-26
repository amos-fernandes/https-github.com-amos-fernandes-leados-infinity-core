import { Lead, LeadStatus } from './types';

export const MOCK_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Carlos Silva',
    company: 'Tech Solutions Ltda',
    email: 'carlos@techsol.com',
    value: 15000,
    status: LeadStatus.QUALIFIED,
    createdAt: '2023-10-01',
    lastActivity: '2023-10-05',
    probability: 60,
    tags: ['SaaS', 'B2B']
  },
  {
    id: '2',
    name: 'Ana Pereira',
    company: 'Varejo Global',
    email: 'ana@varejoglobal.com',
    value: 45000,
    status: LeadStatus.NEGOTIATION,
    createdAt: '2023-09-15',
    lastActivity: '2023-10-06',
    probability: 85,
    tags: ['Enterprise']
  },
  {
    id: '3',
    name: 'Roberto Mendes',
    company: 'Agência Criativa',
    email: 'roberto@agenciacria.com',
    value: 8000,
    status: LeadStatus.NEW,
    createdAt: '2023-10-07',
    lastActivity: '2023-10-07',
    probability: 20,
    tags: ['SMB']
  },
  {
    id: '4',
    name: 'Fernanda Lima',
    company: 'Logística Rapida',
    email: 'fernanda@lograp.com',
    value: 22000,
    status: LeadStatus.PROPOSAL,
    createdAt: '2023-09-28',
    lastActivity: '2023-10-04',
    probability: 50,
    tags: ['Logistics']
  },
  {
    id: '5',
    name: 'João Souza',
    company: 'Construtora Horizonte',
    email: 'joao@horizonte.com.br',
    value: 120000,
    status: LeadStatus.WON,
    createdAt: '2023-08-10',
    lastActivity: '2023-10-01',
    probability: 100,
    tags: ['Construction']
  },
   {
    id: '6',
    name: 'Mariana Costa',
    company: 'StartUp Financeira',
    email: 'mari@fintech.com',
    value: 35000,
    status: LeadStatus.CONTACTED,
    createdAt: '2023-10-02',
    lastActivity: '2023-10-03',
    probability: 30,
    tags: ['Fintech']
  }
];
