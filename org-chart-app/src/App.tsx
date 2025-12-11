/**
 * App.tsx - Main Application Component
 * 
 * This is the root component for the Org Chart application.
 * It manages the global state for persons, relationships, and selection.
 * 
 * TO CUSTOMIZE THE ORG STRUCTURE:
 * ================================
 * Edit the file `src/data/seedData.ts` to modify the initial org structure.
 * See the comments in that file for detailed instructions on the data format.
 */

import { useState, useCallback } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import type { OrgPerson, OrgRelationship, PersonFormData, RelationshipFormData } from './types';
import { initialOrgData } from './data/seedData';
import { generateId } from './utils/layoutUtils';
import OrgChartCanvas from './components/OrgChartCanvas';
import InspectorPanel from './components/InspectorPanel';
import Toolbar from './components/Toolbar';
import Legend from './components/Legend';

function App() {
  // Main state for org chart data
  const [persons, setPersons] = useState<OrgPerson[]>(initialOrgData.persons);
  const [relationships, setRelationships] = useState<OrgRelationship[]>(initialOrgData.relationships);
  
  // UI state
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [showInspector, setShowInspector] = useState(true);

  // Get the currently selected person
  const selectedPerson = selectedPersonId 
    ? persons.find(p => p.id === selectedPersonId) || null 
    : null;

  // Handle node selection
  const handleNodeClick = useCallback((personId: string) => {
    setSelectedPersonId(personId);
    setShowInspector(true);
  }, []);

  // Handle saving changes to a person
  const handleSavePerson = useCallback((id: string, data: PersonFormData) => {
    setPersons(prev => prev.map(person => 
      person.id === id
        ? {
            ...person,
            name: data.name,
            title: data.title,
            accountRole: data.accountRole,
            isDRI: data.isDRI,
            department: data.department,
            notes: data.notes,
          }
        : person
    ));
  }, []);

  // Handle deleting a person
  const handleDeletePerson = useCallback((id: string) => {
    // Remove the person
    setPersons(prev => prev.filter(person => person.id !== id));
    // Remove any relationships involving this person
    setRelationships(prev => prev.filter(
      rel => rel.fromId !== id && rel.toId !== id
    ));
    // Clear selection if deleted person was selected
    if (selectedPersonId === id) {
      setSelectedPersonId(null);
    }
  }, [selectedPersonId]);

  // Handle closing the inspector panel
  const handleCloseInspector = useCallback(() => {
    setSelectedPersonId(null);
    setShowInspector(false);
  }, []);

  // Handle adding a new person
  const handleAddNode = useCallback((data: PersonFormData, parentId?: string) => {
    const newId = generateId();
    const newPerson: OrgPerson = {
      id: newId,
      name: data.name,
      title: data.title,
      accountRole: data.accountRole,
      isDRI: data.isDRI,
      department: data.department || undefined,
      notes: data.notes || undefined,
    };

    setPersons(prev => [...prev, newPerson]);

    // If a parent is specified, create a direct report relationship
    if (parentId) {
      const newRelationship: OrgRelationship = {
        fromId: parentId,
        toId: newId,
        type: 'solid',
        label: 'Direct Report',
      };
      setRelationships(prev => [...prev, newRelationship]);
    }
  }, []);

  // Handle adding a new relationship
  const handleAddRelationship = useCallback((data: RelationshipFormData): boolean => {
    const newRelationship: OrgRelationship = {
      fromId: data.fromId,
      toId: data.toId,
      type: data.type,
      label: data.label || undefined,
    };

    setRelationships(prev => [...prev, newRelationship]);
    return true;
  }, []);

  // Handle layout position changes (from dragging nodes)
  const handleLayoutChange = useCallback((positions: Map<string, { x: number; y: number }>) => {
    setPersons(prev => prev.map(person => {
      const pos = positions.get(person.id);
      if (pos) {
        return { ...person, position: pos };
      }
      return person;
    }));
  }, []);

  // Handle layout reset
  const handleLayoutReset = useCallback(() => {
    // Remove position data to trigger automatic re-layout
    setPersons(prev => prev.map(person => ({
      ...person,
      position: undefined,
    })));
  }, []);

  // Get existing relationships for validation
  const existingRelationships = relationships.map(rel => ({
    fromId: rel.fromId,
    toId: rel.toId,
  }));

  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex bg-gray-100">
        {/* Main canvas area */}
        <div className="flex-1 relative">
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-20 bg-white/90 backdrop-blur-sm border-b border-gray-200 px-6 py-3">
            <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">Strategic Account Org Chart</h1>
                  <p className="text-xs text-gray-500">Interactive organization visualization</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  {persons.length} people • {relationships.length} relationships
                </span>
                <button
                  onClick={() => setShowInspector(!showInspector)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    showInspector
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {showInspector ? 'Hide' : 'Show'} Inspector
                </button>
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="absolute inset-0 pt-16">
            <OrgChartCanvas
              persons={persons}
              relationships={relationships}
              selectedPersonId={selectedPersonId}
              onNodeClick={handleNodeClick}
              onLayoutChange={handleLayoutChange}
            />
          </div>

          {/* Toolbar (left side) */}
          <div className="absolute top-20 left-0">
            <Toolbar
              persons={persons}
              existingRelationships={existingRelationships}
              onAddNode={handleAddNode}
              onAddRelationship={handleAddRelationship}
              onLayoutReset={handleLayoutReset}
            />
          </div>

          {/* Legend (bottom left) */}
          <Legend />
        </div>

        {/* Inspector panel (right side) */}
        {showInspector && (
          <InspectorPanel
            selectedPerson={selectedPerson}
            onSave={handleSavePerson}
            onDelete={handleDeletePerson}
            onClose={handleCloseInspector}
          />
        )}
      </div>
    </ReactFlowProvider>
  );
}

export default App;
