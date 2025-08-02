import React from 'react';

function Projects() {
  return (
    <section className="mb-5">
      <h2 className="text-center mb-4">Proyectos</h2>
      <div className="d-flex justify-content-center">
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <p className="card-text">Algunos de los proyectos en los que he trabajado.</p>
              <a
                href="https://github.com/frivblon"
                className="btn btn-outline-primary"
                target="_blank"
                rel="noreferrer"
              >
                Ver en GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
