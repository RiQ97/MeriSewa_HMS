import React from 'react';
import { X, Building2, UserCircle } from 'lucide-react';

interface WorkspaceModalProps {
    isOpen: boolean;
    onClose: () => void;
    roles: string[];
    onSelectRole: (role: string) => void;
}

const WorkspaceModal: React.FC<WorkspaceModalProps> = ({ isOpen, onClose, roles, onSelectRole }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 transform transition-all scale-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Select Workspace</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <p className="text-gray-600 mb-6">
                    You have access to multiple workspaces. Please select one to continue.
                </p>

                <div className="space-y-3">
                    {roles.map((role) => (
                        <button
                            key={role}
                            onClick={() => onSelectRole(role)}
                            className="w-full flex items-center p-4 border-2 border-gray-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                        >
                            <div className="bg-blue-100 p-3 rounded-lg mr-4 group-hover:bg-blue-200 transition-colors">
                                {role.includes('ADMIN') ? <Building2 className="text-blue-600" size={24} /> : <UserCircle className="text-blue-600" size={24} />}
                            </div>
                            <div className="text-left">
                                <h3 className="font-semibold text-gray-800 group-hover:text-blue-700">{role.replace('_', ' ')}</h3>
                                <p className="text-sm text-gray-500">Access {role.toLowerCase().replace('_', ' ')} dashboard</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkspaceModal;
