// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {
    struct Candidate {
        string name;
        uint256 voteCount;
    }

    mapping(address => bool) public voters;
    Candidate[] public candidates;
    uint256 public votingStart;
    uint256 public votingEnd;

    constructor(string[] memory _names, uint256 _durationMinutes) {
        for (uint i = 0; i < _names.length; i++) {
            candidates.push(Candidate({name: _names[i], voteCount: 0}));
        }
        votingStart = block.timestamp;
        votingEnd = block.timestamp + (_durationMinutes * 1 minutes);
    }

    modifier onlyDuringElection() {
        require(block.timestamp >= votingStart && block.timestamp <= votingEnd, "Election not active");
        _;
    }

    function vote(uint256 _candidateIndex) public onlyDuringElection {
        require(!voters[msg.sender], "You have already voted.");
        require(_candidateIndex < candidates.length, "Invalid candidate.");

        voters[msg.sender] = true;
        candidates[_candidateIndex].voteCount++;
    }
}