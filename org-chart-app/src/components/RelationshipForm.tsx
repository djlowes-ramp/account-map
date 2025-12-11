/**
 * RelationshipForm Component
 * 
 * Form for creating new relationships (edges) between nodes.
 */

import { useState } from 'react';
import type { OrgPerson, RelationshipFormData } from '../types';

interface RelationshipFormProps {
  persons: OrgPerson[];
  onAddRelationship: (data: RelationshipFormData) => boolean;
  existingRelationships: { fromId: string; toId: string }[];
}

const RelationshipForm = ({ persons, onAddRelationship, existingRelationships }: RelationshipFormProps) => {
  const [formData, setFormData] = useState<RelationshipFormData>({
    fromId: '',
    toId: '',
    type: 'solid',
    label: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (!formData.fromId || !formData.toId) {
      setError('Please select both source and target nodes');
      return;
    }

    if (formData.fromId === formData.toId) {
      setError('Source and target cannot be the same node');
      return;
    }

    // Check for duplicate relationship
    const isDuplicate = existingRelationships.some(
      (rel) => rel.fromId === formData.fromId && rel.toId === formData.toId
    );

    if (isDuplicate) {
      setError('This relationship already exists');
      return;
    }

    const added = onAddRelationship(formData);
    if (added) {
      setSuccess(true);
      setFormData({ fromId: '', toId: '', type: 'solid', label: '' });
      setTimeout(() => setSuccess(false), 2000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        Add Relationship
      </h3>

      {/* From Node */}
      <div>
        <label htmlFor="fromId" className="block text-xs font-medium text-gray-600 mb-1">
          From (Source)
        </label>
        <select
          id="fromId"
          name="fromId"
          value={formData.fromId}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">Select source node...</option>
          {persons.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name} ({person.title})
            </option>
          ))}
        </select>
      </div>

      {/* To Node */}
      <div>
        <label htmlFor="toId" className="block text-xs font-medium text-gray-600 mb-1">
          To (Target)
        </label>
        <select
          id="toId"
          name="toId"
          value={formData.toId}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">Select target node...</option>
          {persons.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name} ({person.title})
            </option>
          ))}
        </select>
      </div>

      {/* Relationship Type */}
      <div>
        <label htmlFor="type" className="block text-xs font-medium text-gray-600 mb-1">
          Relationship Type
        </label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="solid">Solid (Direct Report)</option>
          <option value="dotted">Dotted (Matrix/Influence)</option>
        </select>
      </div>

      {/* Label (optional) */}
      <div>
        <label htmlFor="label" className="block text-xs font-medium text-gray-600 mb-1">
          Label (optional)
        </label>
        <input
          type="text"
          id="label"
          name="label"
          value={formData.label}
          onChange={handleChange}
          placeholder="e.g., Advisory, Technical Support"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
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
          <p className="text-xs text-green-700">Relationship added successfully!</p>
        </div>
      )}

      {/* Submit button */}
      <button
        type="submit"
        className="w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Add Relationship
      </button>
    </form>
  );
};

export default RelationshipForm;
