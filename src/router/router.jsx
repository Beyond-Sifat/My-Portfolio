import { createBrowserRouter } from 'react-router';
import BlogDetails from '../Component/Blog/BlogDetails';
import BlogPage from '../Component/Blog/BlogPage';
import Home from '../Component/Home';
import ProjectsDetails from '../Component/Projects/ProjectsDetails';
import MainLayout from '../Layouts/MainLayout';
import Error from '../Page/Error';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <Error />,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: 'projectsDetails/:id',
                Component: ProjectsDetails,
            },
            {
                path: 'blog',
                Component: BlogPage,
            },
            {
                path: 'blog/:id',
                Component: BlogDetails,
            },
        ],
    },
]);
