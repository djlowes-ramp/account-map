/**
 * Type definitions for the Org Chart application
 * 
 * These types define the data model for persons/roles and their relationships
 * in a strategic account engagement org structure.
 */

/**
 * Account role types for strategic engagement
 * - Sell-to: Primary sales target
 * - Build-with: Technical partnership/integration
 * - Sell-through: Channel/distribution partner
 * - Sell-with: Co-selling arrangement
 */
export type AccountRole = 'Sell-to' | 'Build-with' | 'Sell-through' | 'Sell-with' | 'Advisory' | 'Executive Sponsor';

/**
 * Relationship type between nodes
 * - solid: Direct reporting relationship
 * - dotted: Matrix/influence/advisory relationship
 */
export type RelationshipType = 'solid' | 'dotted';

/**
 * Person/Role node in the org chart
 */
export interface OrgPerson {
  /** Unique identifier for the person/role */
  id: string;
  /** Person's full name */
  name: string;
  /** Job title/role */
  title: string;
  /** Strategic account engagement role */
  accountRole: AccountRole;
  /** Whether this person is the Directly Responsible Individual */
  isDRI?: boolean;
  /** Department or team */
  department?: string;
  /** Additional notes about this person/role */
  notes?: string;
  /** Position coordinates for the chart (managed by layout) */
  position?: { x: number; y: number };
}

/**
 * Relationship/Edge between two nodes in the org chart
 */
export interface OrgRelationship {
  /** Source node ID */
  fromId: string;
  /** Target node ID */
  toId: string;
  /** Type of relationship (solid = direct report, dotted = matrix/influence) */
  type: RelationshipType;
  /** Optional label for the relationship */
  label?: string;
}

/**
 * Complete org chart data structure
 */
export interface OrgChartData {
  /** All persons/roles in the org chart */
  persons: OrgPerson[];
  /** All relationships between persons */
  relationships: OrgRelationship[];
}

/**
 * Form data for creating/editing a person
 */
export interface PersonFormData {
  name: string;
  title: string;
  accountRole: AccountRole;
  isDRI: boolean;
  department: string;
  notes: string;
}

/**
 * Form data for creating a relationship
 */
export interface RelationshipFormData {
  fromId: string;
  toId: string;
  type: RelationshipType;
  label: string;
}
