import React from 'react';
import { Button, Card, Badge } from 'react-bootstrap';
import { PencilSquare, Trash3 } from 'react-bootstrap-icons';

const getPriorityVariant = (priority) => {
  switch (priority) {
    case 'High':
      return 'danger';
    case 'Medium':
      return 'warning';
    case 'Low':
      return 'success';
    default:
      return 'secondary';
  }
};

const TaskList = ({ tasks, deleteTask, showEditForm }) => {
  return (
    <div className="mt-4">
      {tasks.length === 0 ? (
        <p className="text-muted text-center mt-3">No tasks yet. Add one!</p>
      ) : (
        tasks.map((task) => (
          <Card
            key={task.id}
            className="mb-3 shadow-sm border-0 rounded-4"
            style={{ backgroundColor: '#f8f9fa' }}
          >
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-2 text-primary fw-bold">{task.name}</h5>
                <div className="mb-1">
                  <Badge bg={getPriorityVariant(task.priority)} className="me-2">
                    {task.priority}
                  </Badge>
                  <Badge
                    bg={
                      task.status === 'Done'
                        ? 'success'
                        : task.status === 'In Progress'
                        ? 'info'
                        : 'secondary'
                    }
                  >
                    {task.status}
                  </Badge>
                </div>
                <small className="text-muted">
                  Deadline: {task.deadline ? task.deadline : 'No deadline'}
                </small>
              </div>
              <div>
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="me-2 rounded-pill"
                  onClick={() => showEditForm(task)}
                >
                  <PencilSquare /> Edit
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="rounded-pill"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash3 /> Delete
                </Button>
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
};

export default TaskList;
