'use client'
import React, { useState } from 'react';
import {WalletButton} from "@vechain/dapp-kit-react"

const CrowdfundingPlatform = () => {
  const [createForm, setCreateForm] = useState({
    title: '',
    description: '',
    goalAmount: '',
    durationInDays: ''
  });

  const [contributeForm, setContributeForm] = useState({
    campaignId: '',
    amount: ''
  });

  const [withdrawCampaignId, setWithdrawCampaignId] = useState('');
  const [refundCampaignId, setRefundCampaignId] = useState('');
  const [viewCampaignId, setViewCampaignId] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <WalletButton />
        <header className="text-center text-white mb-12">
          <h1 className="text-5xl font-bold mb-3 drop-shadow-lg">
            Decentralized Crowdfunding Platform
          </h1>
          <p className="text-xl opacity-90">
            Create campaigns, contribute, and manage funds on the blockchain
          </p>
        </header>

        {/* Create Campaign Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6 hover:shadow-purple-500/50 transition-all duration-300">
          <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b-4 border-purple-700 pb-3">
            Create New Campaign
          </h2>
          
          <div className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Campaign Title
              </label>
              <input
                type="text"
                value={createForm.title}
                onChange={(e) => setCreateForm({...createForm, title: e.target.value})}
                placeholder="Enter campaign title"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description
              </label>
              <textarea
                value={createForm.description}
                onChange={(e) => setCreateForm({...createForm, description: e.target.value})}
                placeholder="Describe your campaign"
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Goal Amount (ETH)
                </label>
                <input
                  type="number"
                  value={createForm.goalAmount}
                  onChange={(e) => setCreateForm({...createForm, goalAmount: e.target.value})}
                  placeholder="0.0"
                  step="0.01"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Duration (Days)
                </label>
                <input
                  type="number"
                  value={createForm.durationInDays}
                  onChange={(e) => setCreateForm({...createForm, durationInDays: e.target.value})}
                  placeholder="30"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-700 text-white font-bold py-4 rounded-lg hover:from-purple-700 hover:to-indigo-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Create Campaign
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Contribute to Campaign Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-purple-500/50 transition-all duration-300">
            <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b-4 border-purple-700 pb-3">
              Contribute
            </h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Campaign ID
                </label>
                <input
                  type="number"
                  value={contributeForm.campaignId}
                  onChange={(e) => setContributeForm({...contributeForm, campaignId: e.target.value})}
                  placeholder="0"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Contribution Amount (ETH)
                </label>
                <input
                  type="number"
                  value={contributeForm.amount}
                  onChange={(e) => setContributeForm({...contributeForm, amount: e.target.value})}
                  placeholder="0.0"
                  step="0.01"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>

              <button className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white font-bold py-4 rounded-lg hover:from-green-600 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Contribute to Campaign
              </button>
            </div>
          </div>

          {/* View Campaign Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-purple-500/50 transition-all duration-300">
            <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b-4 border-purple-700 pb-3">
              View Campaign
            </h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Campaign ID
                </label>
                <input
                  type="number"
                  value={viewCampaignId}
                  onChange={(e) => setViewCampaignId(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>

              <button className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold py-4 rounded-lg hover:from-blue-600 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Get Campaign Details
              </button>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  Campaign details will appear here
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Withdraw Funds Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-purple-500/50 transition-all duration-300">
            <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b-4 border-purple-700 pb-3">
              Withdraw Funds
            </h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Campaign ID
                </label>
                <input
                  type="number"
                  value={withdrawCampaignId}
                  onChange={(e) => setWithdrawCampaignId(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>

              <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold py-4 rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Withdraw Campaign Funds
              </button>

              <p className="text-sm text-gray-500 mt-3">
                Only available to campaign creators after deadline if goal is reached
              </p>
            </div>
          </div>

          {/* Get Refund Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-purple-500/50 transition-all duration-300">
            <h2 className="text-3xl font-bold text-purple-700 mb-6 border-b-4 border-purple-700 pb-3">
              Get Refund
            </h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Campaign ID
                </label>
                <input
                  type="number"
                  value={refundCampaignId}
                  onChange={(e) => setRefundCampaignId(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
                />
              </div>

              <button className="w-full bg-gradient-to-r from-red-500 to-red-700 text-white font-bold py-4 rounded-lg hover:from-red-600 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Claim Refund
              </button>

              <p className="text-sm text-gray-500 mt-3">
                Only available to contributors after deadline if goal is not reached
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-white mt-12 opacity-75">
          <p className="text-sm">
            Connect your Web3 wallet to interact with the smart contract
          </p>
        </footer>
      </div>
    </div>
  );
};

export default CrowdfundingPlatform;