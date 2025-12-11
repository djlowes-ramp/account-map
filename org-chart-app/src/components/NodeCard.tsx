/**
 * NodeCard Component
 * 
 * Renders a person/role card in the org chart.
 * Displays name, title, account role, department, and DRI badge.
 */

import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { AccountRole } from '../types';

interface NodeCardProps {
  data: {
    id: string;
    name: string;
    title: string;
    accountRole: AccountRole;
    isDRI?: boolean;
    department?: string;
    notes?: string;
    isSelected?: boolean;
  };
}

/**
 * Get the color scheme for different account roles
 */
const getAccountRoleColors = (role: AccountRole): { bg: string; text: string; border: string } => {
  switch (role) {
    case 'Sell-to':
      return { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' };
    case 'Build-with':
      return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' };
    case 'Sell-through':
      return { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' };
    case 'Sell-with':
      return { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300' };
    case 'Advisory':
      return { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-300' };
    case 'Executive Sponsor':
      return { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-300' };
    default:
      return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-300' };
  }
};

/**
 * Get initials from a name
 */
const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const NodeCard = ({ data }: NodeCardProps) => {
  const roleColors = getAccountRoleColors(data.accountRole);
  const isSelected = data.isSelected;

  return (
    <div
      className={`
        w-[280px] bg-white rounded-xl shadow-md border-2 
        transition-all duration-200 ease-in-out
        hover:shadow-lg hover:scale-[1.02]
        ${isSelected ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-gray-200'}
        ${data.isDRI ? 'ring-2 ring-amber-400 ring-offset-2' : ''}
      `}
    >
      {/* Connection handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-indigo-500 !w-3 !h-3 !border-2 !border-white"
      />
      
      {/* Card header with avatar and name */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className={`
            w-12 h-12 rounded-full flex items-center justify-center
            ${data.isDRI ? 'bg-amber-500' : 'bg-indigo-500'}
            text-white font-semibold text-sm flex-shrink-0
          `}>
            {getInitials(data.name)}
          </div>
          
          {/* Name and title */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm leading-tight truncate">
              {data.name}
            </h3>
            <p className="text-gray-600 text-xs mt-0.5 leading-tight line-clamp-2">
              {data.title}
            </p>
          </div>
        </div>
        
        {/* Badges row */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {/* DRI Badge */}
          {data.isDRI && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-300">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              DRI
            </span>
          )}
          
          {/* Account Role Badge */}
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${roleColors.bg} ${roleColors.text} border ${roleColors.border}`}>
            {data.accountRole}
          </span>
          
          {/* Department Badge */}
          {data.department && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-300">
              {data.department}
            </span>
          )}
        </div>
        
        {/* Notes preview (if exists) */}
        {data.notes && (
          <p className="text-xs text-gray-500 mt-2 line-clamp-1 italic">
            {data.notes}
          </p>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-indigo-500 !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
};

export default memo(NodeCard);
