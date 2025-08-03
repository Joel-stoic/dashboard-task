import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import StatusBadge from './StatusBadage';
import Tag from './Tag';
import Avatar from './Avatar';

const LeadsTable = () => {
  const leads = [
    {
      id: '#3066',
      customer: 'Olivia Rhye',
      company: 'Empire Mark',
      email: 'rhye@empiremark.io',
      phone: '+1 (218) 699-3149',
      value: '$1,821.02',
      tags: 'Important',
      source: 'Facebook',
      assignedTo: 'Olivia Rhye',
      status: 'Customer',
      created: 'Just now'
    },
    {
      id: '#3065',
      customer: 'Phoenix Baker',
      company: 'Wit Ventures',
      email: 'baker@witventures.com',
      phone: '+1 (326) 507-6709',
      value: '$8,398.70',
      tags: 'Follow up',
      source: 'Facebook',
      assignedTo: 'Phoenix Baker',
      status: 'Qualified',
      created: '44 mins ago'
    },
    {
      id: '#3064',
      customer: 'Lana Steiner',
      company: 'Factor Four',
      email: 'steiner@factorfour.com',
      phone: '+1 (208) 608-6292',
      value: '$5,286.94',
      tags: 'Review',
      source: 'LinkedIn',
      assignedTo: 'Lana Steiner',
      status: 'Working',
      created: '3 hr ago'
    },
    {
      id: '#3063',
      customer: 'Demi Wilkinson',
      company: 'Market Square',
      email: 'wilkinson@marketsq.com',
      phone: '+1 (317) 234-6462',
      value: '$2,968.95',
      tags: 'Follow up',
      source: 'Dribbble',
      assignedTo: 'Demi Wilkinson',
      status: 'Contacted',
      created: '7 hr ago'
    }
  ];

  return (
    <div className="bg-white">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lead ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tags</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leads.map((lead, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{lead.id}</td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-blue-600 cursor-pointer hover:underline">
                    {lead.customer}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{lead.company}</td>
                <td className="px-6 py-4 text-sm text-blue-600 cursor-pointer hover:underline">{lead.email}</td>
                <td className="px-6 py-4 text-sm text-blue-600 cursor-pointer hover:underline">{lead.phone}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{lead.value}</td>
                <td className="px-6 py-4">
                  <Tag tag={lead.tags} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{lead.source}</td>
                <td className="px-6 py-4">
                  <Avatar name={lead.assignedTo} />
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{lead.created}</td>
                <td className="px-6 py-4">
                  <MoreHorizontal className="h-4 w-4 text-gray-400 cursor-pointer hover:text-gray-600" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadsTable;