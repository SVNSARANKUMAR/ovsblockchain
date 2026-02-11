import { Actor, HttpAgent } from '@dfinity/agent';
import { AuthClient } from '@dfinity/auth-client';
import { idlFactory } from './declarations/voting_backend';

const isLocal = process.env.DFX_NETWORK !== 'ic';
const host = isLocal ? 'http://localhost:4943' : 'https://ic0.app';

let authClient = null;
let actor = null;

// Get canister ID from environment or use local
const canisterId = process.env.CANISTER_ID_VOTING_BACKEND ||
    process.env.VOTING_BACKEND_CANISTER_ID ||
    'u6s2n-gx777-77774-qaaba-cai'; // Default local canister ID

export const initAuth = async () => {
    authClient = await AuthClient.create();

    if (await authClient.isAuthenticated()) {
        await setupActor();
    }

    return authClient;
};

export const login = async () => {
    return new Promise(async (resolve, reject) => {
        try {
            console.log('🔐 Starting login process...');

            if (!authClient) {
                console.log('Creating auth client...');
                authClient = await AuthClient.create();
            }

            const identityProvider = isLocal
                ? `http://uxrrr-q7777-77774-qaaaq-cai.localhost:4943`
                : 'https://identity.ic0.app';

            console.log('✅ Identity Provider:', identityProvider);
            console.log('🌐 Opening authentication window...');

            authClient.login({
                identityProvider,
                windowOpenerFeatures: `
                    left=${window.screen.width / 2 - 525 / 2},
                    top=${window.screen.height / 2 - 705 / 2},
                    toolbar=0,location=0,menubar=0,width=525,height=705
                `,
                maxTimeToLive: BigInt(7 * 24 * 60 * 60 * 1000 * 1000 * 1000), // 7 days
                onSuccess: async () => {
                    console.log('✅ Login successful!');
                    try {
                        await setupActor();
                        console.log('✅ Actor setup complete');
                        resolve(true);
                    } catch (err) {
                        console.error('❌ Error setting up actor:', err);
                        reject(err);
                    }
                },
                onError: (error) => {
                    console.error('❌ Login failed:', error);
                    reject(error);
                },
            });

            console.log('⏳ Waiting for authentication...');
        } catch (error) {
            console.error('❌ Login initialization error:', error);
            reject(error);
        }
    });
};

export const logout = async () => {
    if (authClient) {
        await authClient.logout();
    }
    actor = null;
    authClient = null;
    console.log('🚪 Logged out and cleared authentication state');
};

export const isAuthenticated = async () => {
    if (!authClient) {
        authClient = await AuthClient.create();
    }
    return await authClient.isAuthenticated();
};

export const getIdentity = async () => {
    if (!authClient) {
        authClient = await AuthClient.create();
    }
    return authClient.getIdentity();
};

export const getPrincipal = async () => {
    const identity = await getIdentity();
    return identity.getPrincipal().toString();
};

const setupActor = async () => {
    const identity = authClient.getIdentity();

    const agent = new HttpAgent({
        host,
        identity,
    });

    // Fetch root key for certificate validation during development
    if (isLocal) {
        await agent.fetchRootKey().catch(err => {
            console.warn('Unable to fetch root key. Check if the local replica is running');
            console.error(err);
        });
    }

    actor = Actor.createActor(idlFactory, {
        agent,
        canisterId,
    });
};

export const getActor = () => {
    if (!actor) {
        throw new Error('Actor not initialized. Please login first.');
    }
    return actor;
};

// Voting System API

export const initializeSystem = async () => {
    const actor = getActor();
    return await actor.initialize();
};

export const registerCitizen = async (data) => {
    try {
        console.log('📡 Calling backend registerCitizen with:', data);
        const actor = getActor();
        if (!actor) {
            throw new Error('Actor not initialized. Please login first.');
        }
        const result = await actor.registerCitizen(
            data.fullName,
            data.dateOfBirth,
            data.aadhaarNumber,
            data.mobileNumber,
            data.address,
            data.gender,
            data.aadhaarPhotoUrl,
            data.photoUrl
        );
        console.log('📡 Backend response:', result);
        return result;
    } catch (error) {
        console.error('📡 Service registerCitizen error:', error);
        throw error;
    }
};

export const getMyCitizenProfile = async () => {
    const actor = getActor();
    return await actor.getMyCitizenProfile();
};

export const verifyCitizen = async (principal, approve, voterIdNumber, rejectionReason) => {
    const actor = getActor();
    return await actor.verifyCitizen(principal, approve, voterIdNumber, rejectionReason);
};

export const getPendingCitizens = async () => {
    const actor = getActor();
    return await actor.getPendingCitizens();
};

export const getAllCitizens = async () => {
    const actor = getActor();
    return await actor.getAllCitizens();
};

export const createElection = async (data) => {
    const actor = getActor();
    return await actor.createElection(data);
};

export const addCandidate = async (data) => {
    const actor = getActor();
    return await actor.addCandidate(data);
};

export const startVoting = async (electionId) => {
    const actor = getActor();
    return await actor.startVoting(electionId);
};

export const endVoting = async (electionId) => {
    const actor = getActor();
    return await actor.endVoting(electionId);
};

export const getAllElections = async () => {
    const actor = getActor();
    return await actor.getAllElections();
};

export const getElection = async (electionId) => {
    const actor = getActor();
    return await actor.getElection(electionId);
};

export const getCandidates = async (electionId) => {
    const actor = getActor();
    return await actor.getCandidates(electionId);
};

export const castVote = async (electionId, candidateId) => {
    const actor = getActor();
    return await actor.castVote(electionId, candidateId);
};

export const hasVoted = async (electionId) => {
    const actor = getActor();
    return await actor.hasVoted(electionId);
};

export const getElectionResults = async (electionId) => {
    const actor = getActor();
    return await actor.getElectionResults(electionId);
};

export const amIAdmin = async () => {
    const actor = getActor();
    return await actor.amIAdmin();
};

export const addAdmin = async (principal) => {
    const actor = getActor();
    return await actor.addAdmin(principal);
};

export const getAdmins = async () => {
    const actor = getActor();
    return await actor.getAdmins();
};

export const getStatistics = async () => {
    const actor = getActor();
    return await actor.getStatistics();
};

export const getAuditLogs = async (limit) => {
    const actor = getActor();
    return await actor.getAuditLogs(limit);
};

export const getSystemInfo = async () => {
    try {
        // Try with authenticated actor first
        if (actor) {
            return await actor.getSystemInfo();
        }

        // Fall back to anonymous actor for public calls
        const agent = new HttpAgent({ host });
        if (isLocal) {
            await agent.fetchRootKey().catch(err => {
                console.warn('Unable to fetch root key');
            });
        }

        const anonymousActor = Actor.createActor(idlFactory, {
            agent,
            canisterId,
        });

        return await anonymousActor.getSystemInfo();
    } catch (error) {
        console.error('Error getting system info:', error);
        throw error;
    }
};
