/**
 * InspectorPanel Component
 * 
 * Right-side panel for viewing and editing node details.
 * Shows editable fields for the selected person/role.
 */

import { useState } from 'react';
import type { OrgPerson, AccountRole, PersonFormData } from '../types';

interface InspectorPanelProps {
  selectedPerson: OrgPerson | null;
  onSave: (id: string, data: PersonFormData) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const ACCOUNT_ROLES: AccountRole[] = [
  'Sell-to',
  'Build-with',
  'Sell-through',
  'Sell-with',
  'Advisory',
  'Executive Sponsor',
];

// Separate component for the form to leverage React's key-based reset
interface PersonFormProps {
  person: OrgPerson;
  onSave: (id: string, data: PersonFormData) => void;
  onDelete: (id: string) => void;
}

const PersonForm = ({ person, onSave, onDelete }: PersonFormProps) => {
  const [formData, setFormData] = useState<PersonFormData>({
    name: person.name,
    title: person.title,
    accountRole: person.accountRole,
    isDRI: person.isDRI || false,
    department: person.department || '',
    notes: person.notes || '',
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSave = () => {
    onSave(person.id, formData);
  };

  const handleDelete = () => {
    onDelete(person.id);
    setShowDeleteConfirm(false);
  };

  return (
    <>
      {/* Form */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="Enter name"
          />
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title / Role
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="Enter job title"
          />
        </div>

        {/* Account Role */}
        <div>
          <label htmlFor="accountRole" className="block text-sm font-medium text-gray-700 mb-1">
            Account Role
          </label>
          <select
            id="accountRole"
            name="accountRole"
            value={formData.accountRole}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm bg-white"
          >
            {ACCOUNT_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Department */}
        <div>
          <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
            Department
          </label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="e.g., Engineering, Sales"
          />
        </div>

        {/* DRI Checkbox */}
        <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
          <input
            type="checkbox"
            id="isDRI"
            name="isDRI"
            checked={formData.isDRI}
            onChange={handleInputChange}
            className="w-4 h-4 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
          />
          <div>
            <label htmlFor="isDRI" className="text-sm font-medium text-gray-900 cursor-pointer">
              Directly Responsible Individual (DRI)
            </label>
            <p className="text-xs text-gray-500">Mark this person as the primary point of contact</p>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm resize-none"
            placeholder="Add any additional notes about this person..."
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button
          onClick={handleSave}
          className="w-full px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Save Changes
        </button>

        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full px-4 py-2 bg-white text-red-600 font-medium rounded-lg border border-red-300 hover:bg-red-50 transition-colors"
          >
            Delete Node
          </button>
        ) : (
          <div className="p-3 bg-red-50 rounded-lg border border-red-200">
            <p className="text-sm text-red-800 mb-2">Are you sure you want to delete this node?</p>
            <div className="flex gap-2">
              <button
                onClick={handleDelete}
                className="flex-1 px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded hover:bg-red-700 transition-colors"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-3 py-1.5 bg-white text-gray-700 text-sm font-medium rounded border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

const InspectorPanel = ({ selectedPerson, onSave, onDelete, onClose }: InspectorPanelProps) => {
  if (!selectedPerson) {
    return (
      <div className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col items-center justify-center text-center p-6">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h3 className="text-gray-600 font-medium">No Node Selected</h3>
        <p className="text-gray-400 text-sm mt-1">
          Click on a card in the org chart to view and edit details
        </p>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gray-50">
        <h2 className="font-semibold text-gray-900">Edit Person</h2>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-200 rounded transition-colors"
          title="Close panel"
        >
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Use key to reset form state when person changes */}
      <PersonForm
        key={selectedPerson.id}
        person={selectedPerson}
        onSave={onSave}
        onDelete={onDelete}
      />
    </div>
  );
};

export default InspectorPanel;
