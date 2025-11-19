"use client";
import { NextPage } from 'next';
import Image from 'next/image';
import MoneyFormatter from '@/app/components/MoneyFormatter';
import StatusBadge, { type StatusBadgeProps } from '@/app/components/StatusBadge';
import PROJECTS from '../data/projectsData';
import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';

interface ProjectDetailsPageProps {
  params: {
    id: string;
  };
}

const ProjectDetailsPage: NextPage<ProjectDetailsPageProps> = ({ params }) => {
  const { id } : { id: string }= useParams();
  const projectId = parseInt(id, 10);
  const project = PROJECTS.find((p) => p.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">{project.title}</h1>
          <p className="text-lg text-gray-600 mt-2">{project.location}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Project Overview</h2>
            
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-medium">Progress</span>
                <span className="text-xl font-bold text-indigo-600">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-indigo-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            {/* User Submitted Photos - Using mock data for now */}
            <div>
              <h3 className="text-2xl font-semibold mb-4">User Submitted Photos</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.images.map((photo, idx) => (
                  <div key={idx} className="group relative">
                    <Image
                      src={photo.url}
                      alt={photo.caption}
                      width={500}
                      height={300}
                      className="rounded-lg object-cover w-full h-48"
                    />
                    <div className="absolute bottom-0 left-0 bg-black bg-opacity-50 text-white p-2 text-sm w-full rounded-b-lg">
                      {photo.caption}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar with Key Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 border-b pb-2">Project Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <StatusBadge status={project.status as StatusBadgeProps['status']} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Budget</p>
                  <p className="text-2xl font-semibold">
                    <MoneyFormatter amount={project.budget} />
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Contractor</p>
                  <p className="text-lg font-medium">{project.contractor}</p>
                </div>
                {/* These details are not in the projectsData.ts, so they are commented out or removed */}
                {/*
                <div>
                  <p className="text-sm text-gray-500">Start Date</p>
                  <p className="text-lg font-medium">N/A</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Expected Completion</p>
                  <p className="text-lg font-medium">N/A</p>
                </div>
                */}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetailsPage;