/**
 * Toolbar Component
 * 
 * Left-side collapsible toolbar with forms for adding nodes and relationships.
 */

import { useState } from 'react';
import type { OrgPerson, PersonFormData, RelationshipFormData } from '../types';
import AddNodeForm from './AddNodeForm';
import RelationshipForm from './RelationshipForm';

interface ToolbarProps {
  persons: OrgPerson[];
  existingRelationships: { fromId: string; toId: string }[];
  onAddNode: (data: PersonFormData, parentId?: string) => void;
  onAddRelationship: (data: RelationshipFormData) => boolean;
  onLayoutReset: () => void;
}

const Toolbar = ({
  persons,
  existingRelationships,
  onAddNode,
  onAddRelationship,
  onLayoutReset,
}: ToolbarProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<'node' | 'relationship'>('node');

  return (
    <div
      className={`absolute top-4 left-4 z-10 transition-all duration-300 ${
        isExpanded ? 'w-80' : 'w-12'
      }`}
    >
      {/* Collapsed state - just show expand button */}
      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="w-12 h-12 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
          title="Expand toolbar"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      )}

      {/* Expanded state */}
      {isExpanded && (
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="p-3 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 text-sm">Org Chart Controls</h2>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 hover:bg-gray-200 rounded transition-colors"
              title="Collapse toolbar"
            >
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tab buttons */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('node')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'node'
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Add Person
            </button>
            <button
              onClick={() => setActiveTab('relationship')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'relationship'
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Add Relationship
            </button>
          </div>

          {/* Tab content */}
          <div className="p-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
            {activeTab === 'node' && (
              <AddNodeForm persons={persons} onAddNode={onAddNode} />
            )}
            {activeTab === 'relationship' && (
              <RelationshipForm
                persons={persons}
                existingRelationships={existingRelationships}
                onAddRelationship={onAddRelationship}
              />
            )}
          </div>

          {/* Layout reset button */}
          <div className="p-3 border-t border-gray-200 bg-gray-50">
            <button
              onClick={onLayoutReset}
              className="w-full px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset Layout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Toolbar;
