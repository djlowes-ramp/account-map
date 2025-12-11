/**
 * Seed data for the Org Chart application
 * 
 * This file contains the initial org structure for a strategic account engagement.
 * 
 * INSTRUCTIONS TO MODIFY:
 * ========================
 * To customize this org structure for a different account:
 * 
 * 1. Update the 'persons' array with your team members:
 *    - Each person needs a unique 'id'
 *    - Set 'isDRI: true' for the Directly Responsible Individual
 *    - Choose an appropriate 'accountRole': 'Sell-to', 'Build-with', 'Sell-through', 'Sell-with', 'Advisory', 'Executive Sponsor'
 * 
 * 2. Update the 'relationships' array to define the org hierarchy:
 *    - 'fromId': The manager/source node
 *    - 'toId': The report/target node
 *    - 'type': 'solid' for direct reports, 'dotted' for matrix/influence relationships
 *    - 'label': Optional description of the relationship
 * 
 * Example structure represented here:
 * 
 *                    Head of Technology Partnerships
 *                                |
 *                    Strategic Partner GM (DRI)
 *                      /         |         \
 *              Strategic AE   Product      Program
 *              (Sell-to)    Partnerships   Manager
 *                          (Build-with/    (Sell-with)
 *                           Sell-through)
 *                    \           |           /
 *                     \    ..... | ....../
 *                      \  .      |     .
 *               Technical Partner    Product &
 *               Consultant          Engineering
 *               (dotted lines)      (dotted lines)
 */

import type { OrgChartData } from '../types';

export const initialOrgData: OrgChartData = {
  persons: [
    // Top of the hierarchy
    {
      id: 'head-partnerships',
      name: 'Sarah Chen',
      title: 'Head of Technology Partnerships',
      accountRole: 'Executive Sponsor',
      isDRI: false,
      department: 'Partnerships',
      notes: 'Executive sponsor for strategic technology partnerships. Reports to CRO.',
    },
    // DRI - Strategic Partner GM
    {
      id: 'partner-gm',
      name: 'Michael Torres',
      title: 'Strategic Partner GM',
      accountRole: 'Sell-to',
      isDRI: true,
      department: 'Partnerships',
      notes: 'DRI for this strategic account. Primary point of contact for all partnership activities.',
    },
    // Direct reports to Partner GM
    {
      id: 'strategic-ae',
      name: 'Emily Watson',
      title: 'Strategic Account Executive',
      accountRole: 'Sell-to',
      isDRI: false,
      department: 'Sales',
      notes: 'Handles commercial negotiations and contract renewals.',
    },
    {
      id: 'product-partnerships',
      name: 'David Kim',
      title: 'Product Partnerships Lead',
      accountRole: 'Build-with',
      isDRI: false,
      department: 'Product',
      notes: 'Manages product integration roadmap and technical partnerships. Also handles sell-through arrangements.',
    },
    {
      id: 'program-manager',
      name: 'Lisa Patel',
      title: 'Partnership Program Manager',
      accountRole: 'Sell-with',
      isDRI: false,
      department: 'Operations',
      notes: 'Coordinates joint go-to-market initiatives and partner enablement programs.',
    },
    // Matrix/Influence relationships (dotted lines)
    {
      id: 'tech-consultant',
      name: 'James Anderson',
      title: 'Technical Partner Consultant',
      accountRole: 'Advisory',
      isDRI: false,
      department: 'Solutions Engineering',
      notes: 'Provides technical advisory support for integration and implementation.',
    },
    {
      id: 'product-engineering',
      name: 'Rachel Green',
      title: 'Product & Engineering Lead',
      accountRole: 'Build-with',
      isDRI: false,
      department: 'Engineering',
      notes: 'Leads the engineering team responsible for partner integrations.',
    },
  ],
  relationships: [
    // Direct reporting lines (solid)
    {
      fromId: 'head-partnerships',
      toId: 'partner-gm',
      type: 'solid',
      label: 'Direct Report',
    },
    {
      fromId: 'partner-gm',
      toId: 'strategic-ae',
      type: 'solid',
      label: 'Direct Report',
    },
    {
      fromId: 'partner-gm',
      toId: 'product-partnerships',
      type: 'solid',
      label: 'Direct Report',
    },
    {
      fromId: 'partner-gm',
      toId: 'program-manager',
      type: 'solid',
      label: 'Direct Report',
    },
    // Matrix/Influence relationships (dotted)
    {
      fromId: 'strategic-ae',
      toId: 'tech-consultant',
      type: 'dotted',
      label: 'Technical Advisory',
    },
    {
      fromId: 'product-partnerships',
      toId: 'tech-consultant',
      type: 'dotted',
      label: 'Technical Advisory',
    },
    {
      fromId: 'product-partnerships',
      toId: 'product-engineering',
      type: 'dotted',
      label: 'Engineering Support',
    },
    {
      fromId: 'program-manager',
      toId: 'product-engineering',
      type: 'dotted',
      label: 'Program Coordination',
    },
  ],
};
