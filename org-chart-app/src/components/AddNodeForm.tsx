/**
 * AddNodeForm Component
 * 
 * Form for adding new person/role nodes to the org chart.
 */

import { useState } from 'react';
import type { OrgPerson, AccountRole, PersonFormData } from '../types';

interface AddNodeFormProps {
  persons: OrgPerson[];
  onAddNode: (data: PersonFormData, parentId?: string) => void;
}

const ACCOUNT_ROLES: AccountRole[] = [
  'Sell-to',
  'Build-with',
  'Sell-through',
  'Sell-with',
  'Advisory',
  'Executive Sponsor',
];

const AddNodeForm = ({ persons, onAddNode }: AddNodeFormProps) => {
  const [formData, setFormData] = useState<PersonFormData>({
    name: '',
    title: '',
    accountRole: 'Sell-to',
    isDRI: false,
    department: '',
    notes: '',
  });
  const [parentId, setParentId] = useState<string>('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    onAddNode(formData, parentId || undefined);
    setSuccess(true);
    setFormData({
      name: '',
      title: '',
      accountRole: 'Sell-to',
      isDRI: false,
      department: '',
      notes: '',
    });
    setParentId('');
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
        Add Person / Role
      </h3>

      {/* Name */}
      <div>
        <label htmlFor="add-name" className="block text-xs font-medium text-gray-600 mb-1">
          Name *
        </label>
        <input
          type="text"
          id="add-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {/* Title */}
      <div>
        <label htmlFor="add-title" className="block text-xs font-medium text-gray-600 mb-1">
          Title / Role *
        </label>
        <input
          type="text"
          id="add-title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter job title"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {/* Account Role */}
      <div>
        <label htmlFor="add-accountRole" className="block text-xs font-medium text-gray-600 mb-1">
          Account Role
        </label>
        <select
          id="add-accountRole"
          name="accountRole"
          value={formData.accountRole}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
        <label htmlFor="add-department" className="block text-xs font-medium text-gray-600 mb-1">
          Department
        </label>
        <input
          type="text"
          id="add-department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="e.g., Engineering, Sales"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {/* Parent Node (optional) */}
      <div>
        <label htmlFor="parentId" className="block text-xs font-medium text-gray-600 mb-1">
          Reports To (optional)
        </label>
        <select
          id="parentId"
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">None (Top-level node)</option>
          {persons.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name} ({person.title})
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          Selecting a person will create a direct report relationship
        </p>
      </div>

      {/* DRI Checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="add-isDRI"
          name="isDRI"
          checked={formData.isDRI}
          onChange={handleChange}
          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
        />
        <label htmlFor="add-isDRI" className="text-sm text-gray-700 cursor-pointer">
          Mark as DRI (Directly Responsible Individual)
        </label>
      </div>

      {/* Error message */}
      {error && (
        <div className="p-2 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs text-red-700">{error}</p>
        </div>
      )}

      {/* Success message */}
      {success && (
        <div className="p-2 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-xs text-green-700">Person added successfully!</p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        className="w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Add Person
      </button>
    </form>
  );
};

export default AddNodeForm;
