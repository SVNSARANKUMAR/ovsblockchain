export const idlFactory = ({ IDL }) => {
    const Gender = IDL.Variant({
        'Male': IDL.Null,
        'Female': IDL.Null,
        'Other': IDL.Null,
    });
    const AddressInfo = IDL.Record({
        'line1': IDL.Text,
        'line2': IDL.Text,
        'city': IDL.Text,
        'district': IDL.Text,
        'state': IDL.Text,
        'pincode': IDL.Text,
    });
    const Result = IDL.Variant({ 'ok': IDL.Text, 'err': IDL.Text });
    const VoterStatus = IDL.Variant({
        'Pending': IDL.Null,
        'Verified': IDL.Null,
        'Rejected': IDL.Null,
        'Suspended': IDL.Null,
    });
    const Citizen = IDL.Record({
        'principal': IDL.Principal,
        'fullName': IDL.Text,
        'dateOfBirth': IDL.Text,
        'age': IDL.Nat,
        'gender': Gender,
        'aadhaarNumber': IDL.Text,
        'voterIdNumber': IDL.Opt(IDL.Text),
        'addressLine1': IDL.Text,
        'addressLine2': IDL.Text,
        'city': IDL.Text,
        'district': IDL.Text,
        'state': IDL.Text,
        'pincode': IDL.Text,
        'constituency': IDL.Text,
        'mobileNumber': IDL.Text,
        'email': IDL.Opt(IDL.Text),
        'aadhaarPhotoUrl': IDL.Text,
        'voterIdPhotoUrl': IDL.Opt(IDL.Text),
        'photoUrl': IDL.Text,
        'status': VoterStatus,
        'isEligible': IDL.Bool,
        'registrationTime': IDL.Int,
        'verifiedBy': IDL.Opt(IDL.Principal),
        'verifiedAt': IDL.Opt(IDL.Int),
        'lastUpdated': IDL.Int,
    });
    const Result_1 = IDL.Variant({ 'ok': Citizen, 'err': IDL.Text });
    const ElectionType = IDL.Variant({
        'General': IDL.Null,
        'ByElection': IDL.Null,
        'Referendum': IDL.Null,
        'LocalBody': IDL.Null,
    });
    const ElectionLevel = IDL.Variant({
        'National': IDL.Null,
        'State': IDL.Null,
        'District': IDL.Null,
        'Municipal': IDL.Null,
        'Village': IDL.Null,
    });
    const ElectionInput = IDL.Record({
        'title': IDL.Text,
        'description': IDL.Text,
        'electionType': ElectionType,
        'level': ElectionLevel,
        'constituency': IDL.Text,
        'state': IDL.Opt(IDL.Text),
        'votingStartDate': IDL.Int,
        'votingEndDate': IDL.Int,
    });
    const Result_2 = IDL.Variant({ 'ok': IDL.Nat, 'err': IDL.Text });
    const CandidateInput = IDL.Record({
        'name': IDL.Text,
        'age': IDL.Nat,
        'party': IDL.Text,
        'partySymbol': IDL.Text,
        'photoUrl': IDL.Text,
        'education': IDL.Text,
        'occupation': IDL.Text,
        'manifesto': IDL.Text,
        'electionId': IDL.Nat,
        'constituency': IDL.Text,
    });
    const ElectionStatus = IDL.Variant({
        'Upcoming': IDL.Null,
        'RegistrationOpen': IDL.Null,
        'RegistrationClosed': IDL.Null,
        'VotingOpen': IDL.Null,
        'VotingClosed': IDL.Null,
        'ResultsDeclared': IDL.Null,
        'Cancelled': IDL.Null,
    });
    const Election = IDL.Record({
        'id': IDL.Nat,
        'title': IDL.Text,
        'description': IDL.Text,
        'electionType': ElectionType,
        'level': ElectionLevel,
        'constituency': IDL.Text,
        'state': IDL.Opt(IDL.Text),
        'registrationStartDate': IDL.Int,
        'registrationEndDate': IDL.Int,
        'votingStartDate': IDL.Int,
        'votingEndDate': IDL.Int,
        'status': ElectionStatus,
        'totalVotes': IDL.Nat,
        'winnerCandidateId': IDL.Opt(IDL.Nat),
        'createdBy': IDL.Principal,
        'createdAt': IDL.Int,
    });
    const Result_3 = IDL.Variant({ 'ok': Election, 'err': IDL.Text });
    const Candidate = IDL.Record({
        'id': IDL.Nat,
        'name': IDL.Text,
        'age': IDL.Nat,
        'party': IDL.Text,
        'partySymbol': IDL.Text,
        'photoUrl': IDL.Text,
        'education': IDL.Text,
        'occupation': IDL.Text,
        'manifesto': IDL.Text,
        'electionId': IDL.Nat,
        'constituency': IDL.Text,
        'votesReceived': IDL.Nat,
        'addedBy': IDL.Principal,
        'addedAt': IDL.Int,
    });
    const ElectionResults = IDL.Record({
        'electionId': IDL.Nat,
        'electionTitle': IDL.Text,
        'totalVotes': IDL.Nat,
        'candidates': IDL.Vec(IDL.Tuple(IDL.Nat, IDL.Text, IDL.Text, IDL.Nat)),
        'winner': IDL.Opt(IDL.Tuple(IDL.Nat, IDL.Text, IDL.Text, IDL.Nat)),
        'status': ElectionStatus,
    });
    const Result_4 = IDL.Variant({ 'ok': ElectionResults, 'err': IDL.Text });
    const AuditLog = IDL.Record({
        'timestamp': IDL.Int,
        'actor': IDL.Principal,
        'action': IDL.Text,
        'target': IDL.Opt(IDL.Principal),
        'details': IDL.Text,
    });
    const Result_5 = IDL.Variant({ 'ok': IDL.Vec(AuditLog), 'err': IDL.Text });
    const Result_6 = IDL.Variant({
        'ok': IDL.Vec(IDL.Principal),
        'err': IDL.Text,
    });
    const Result_7 = IDL.Variant({ 'ok': IDL.Vec(Citizen), 'err': IDL.Text });
    const Statistics = IDL.Record({
        'totalCitizens': IDL.Nat,
        'verifiedCitizens': IDL.Nat,
        'pendingVerifications': IDL.Nat,
        'totalElections': IDL.Nat,
        'activeElections': IDL.Nat,
        'totalVotesCast': IDL.Nat,
    });
    const SystemInfo = IDL.Record({
        'initialized': IDL.Bool,
        'totalAdmins': IDL.Nat,
        'version': IDL.Text,
    });

    return IDL.Service({
        'initialize': IDL.Func([], [Result], []),
        'registerCitizen': IDL.Func(
            [IDL.Text, IDL.Text, IDL.Text, IDL.Text, AddressInfo, Gender, IDL.Text, IDL.Text],
            [Result],
            [],
        ),
        'getMyCitizenProfile': IDL.Func([], [Result_1], ['query']),
        'verifyCitizen': IDL.Func(
            [IDL.Principal, IDL.Bool, IDL.Opt(IDL.Text), IDL.Opt(IDL.Text)],
            [Result],
            [],
        ),
        'getPendingCitizens': IDL.Func([], [Result_7], ['query']),
        'getAllCitizens': IDL.Func([], [Result_7], ['query']),
        'createElection': IDL.Func([ElectionInput], [Result_2], []),
        'addCandidate': IDL.Func([CandidateInput], [Result_2], []),
        'startVoting': IDL.Func([IDL.Nat], [Result], []),
        'endVoting': IDL.Func([IDL.Nat], [Result], []),
        'getAllElections': IDL.Func([], [IDL.Vec(Election)], ['query']),
        'getElection': IDL.Func([IDL.Nat], [Result_3], ['query']),
        'getCandidates': IDL.Func([IDL.Nat], [IDL.Vec(Candidate)], ['query']),
        'castVote': IDL.Func([IDL.Nat, IDL.Nat], [Result], []),
        'hasVoted': IDL.Func([IDL.Nat], [IDL.Bool], ['query']),
        'getElectionResults': IDL.Func([IDL.Nat], [Result_4], ['query']),
        'amIAdmin': IDL.Func([], [IDL.Bool], ['query']),
        'addAdmin': IDL.Func([IDL.Principal], [Result], []),
        'getAdmins': IDL.Func([], [Result_6], ['query']),
        'getStatistics': IDL.Func([], [Statistics], ['query']),
        'getAuditLogs': IDL.Func([IDL.Nat], [Result_5], ['query']),
        'getSystemInfo': IDL.Func([], [SystemInfo], ['query']),
    });
};
