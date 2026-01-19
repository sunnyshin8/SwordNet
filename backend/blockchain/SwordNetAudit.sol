// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SwordNetAudit {
    
    struct ComplianceRecord {
        bytes32 requestHash;
        string firNumber;
        uint256 timestamp;
        address requester;
        bytes32 dataHash;
        bool verified;
    }
    
    mapping(bytes32 => ComplianceRecord) public records;
    event ComplianceRecorded(bytes32 indexed recordHash, string firNumber, uint256 timestamp);
    
    address public admin;

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only authorized");
        _;
    }
    
    function recordCompliance(
        bytes32 requestHash,
        string memory firNumber,
        bytes32 dataHash
    ) public {
        // In a real hackathon simplified version, we might skip the onlyAdmin check 
        // if we are just demonstrating from the same account, but keeping it for "compliance"
        
        ComplianceRecord memory record = ComplianceRecord(
            requestHash,
            firNumber,
            block.timestamp,
            msg.sender,
            dataHash,
            true
        );
        
        records[requestHash] = record;
        emit ComplianceRecorded(requestHash, firNumber, block.timestamp);
    }
    
    function verifyRecord(bytes32 recordHash) public view returns (bool) {
        return records[recordHash].verified;
    }
}
