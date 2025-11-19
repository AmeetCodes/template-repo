export interface Project {
  id: number;
  title: string;
  contractor: string;
  location: string;
  budget: number; // In NPR
  progress: number; // Percentage (0-100)
  status: ProjectStatus;
  images: { url: string; caption: string }[];
}

export type ProjectStatus = 'Active' | 'Completed' | 'Stalled' | 'Red Flagged';


const PROJECTS: Project[] = [
  { id: 101, title: 'Kathmandu-Terai Fast Track Road', contractor: 'Nepali Army', location: 'Makwanpur, Bagmati Province', budget: 175000000000, progress: 45, status: 'Active', images: [{ url: '/image.png', caption: 'Kathmandu-Terai Fast Track Road' }] },
  { id: 102, title: 'Pokhara Regional International Airport', contractor: 'China CAMC Engineering', location: 'Pokhara, Gandaki Province', budget: 22000000000, progress: 100, status: 'Completed', images: [{ url: '/image.png', caption: 'Pokhara Regional International Airport' }] },
  { id: 103, title: 'Upper Tamakoshi Hydropower Project', contractor: 'Sinohydro Corporation', location: 'Dolakha, Bagmati Province', budget: 41000000000, progress: 99, status: 'Active', images: [{ url: '/image.png', caption: 'Upper Tamakoshi Hydropower Project' }] },
  { id: 104, title: 'Dharahara Reconstruction', contractor: 'Raman Construction', location: 'Kathmandu, Bagmati Province', budget: 3500000000, progress: 100, status: 'Completed', images: [{ url: '/image.png', caption: 'Dharahara Reconstruction' }] },
  { id: 105, title: 'Bhairahawa Airport Expansion', contractor: 'Northwest Civil Aviation', location: 'Rupandehi, Lumbini Province', budget: 15000000000, progress: 70, status: 'Stalled', images: [{ url: '/image.png', caption: 'Bhairahawa Airport Expansion' }] },
  { id: 106, title: 'Melamchi Water Supply Project Phase II', contractor: 'CMC S.p.A. (Re-bid)', location: 'Sindhupalchowk, Bagmati Province', budget: 31000000000, progress: 15, status: 'Red Flagged', images: [{ url: '/image.png', caption: 'Melamchi Water Supply Project Phase II' }] },
];

export default PROJECTS;