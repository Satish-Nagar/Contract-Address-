export const CONTRACT_ADDRESS = "0xC1CB1223963B1EC816b153205240f22c9C5980Ba"
export const ABI = [
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""campaignId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""creator"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""string"",
        ""name"": ""title"",
        ""type"": ""string""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""goalAmount"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""deadline"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""CampaignCreated"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""campaignId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""contributor"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""amount"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""ContributionMade"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""campaignId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""creator"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""amount"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""FundsWithdrawn"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""campaignId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""contributor"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""amount"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""RefundClaimed"",
    ""type"": ""event""
  },
  {
    ""inputs"": [],
    ""name"": ""campaignCount"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""campaigns"",
    ""outputs"": [
      {
        ""internalType"": ""address payable"",
        ""name"": ""creator"",
        ""type"": ""address""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""title"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""description"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""goalAmount"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""deadline"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""amountRaised"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""bool"",
        ""name"": ""withdrawn"",
        ""type"": ""bool""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_campaignId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""contribute"",
    ""outputs"": [],
    ""stateMutability"": ""payable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""address"",
        ""name"": """",
        ""type"": ""address""
      }
    ],
    ""name"": ""contributions"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""string"",
        ""name"": ""_title"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""_description"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""_goalAmount"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""_durationInDays"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""createCampaign"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_campaignId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getCampaign"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": ""creator"",
        ""type"": ""address""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""title"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""description"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""goalAmount"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""deadline"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""amountRaised"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""bool"",
        ""name"": ""withdrawn"",
        ""type"": ""bool""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_campaignId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getRefund"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_campaignId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""withdrawFunds"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  }
]