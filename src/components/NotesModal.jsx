import React from 'react';

const NotesModal = ({ isOpen, onClose, problem, noteText, onNoteTextChange, onSave, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-xl font-semibold mb-4">
          Notes for: {problem?.name}
        </h2>
        
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">
            Problem Details:
          </div>
          <div className="text-sm text-gray-800 bg-gray-50 p-3 rounded-lg">
            <div><strong>Platform:</strong> {problem?.platform}</div>
            <div><strong>Difficulty:</strong> {problem?.difficulty}</div>
            <div><strong>Category:</strong> {problem?.dataStructure}</div>
            <div><strong>Pattern:</strong> {problem?.pattern}</div>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Notes:
          </label>
          <textarea
            className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={noteText}
            onChange={(e) => onNoteTextChange(e.target.value)}
            placeholder="Add your notes, insights, or observations about this problem..."
          />
        </div>

        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
          >
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotesModal;
