// src/AppRoutes.js
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from '../auth/Auth';
import PublicUserLayout from "../layouts/public-user-layout";
import EmployerLayout from "../layouts/employer-layout";
import CandidateLayout from "../layouts/candidate-layout";
import { base } from "../globals/route-names";
import AddCategories from "../admin/addCategories";
import AddSubCategory from "../admin/AddSubCategory";
import SubSubCategory from "../admin/SubSubCategory";
import SubSubCategoryDetails from "../app/pannels/public-user/components/pages/SubSubCategoryDetails";
import GlobalSearchBar from "../app/pannels/public-user/components/pages/GlobalSearchBar";
import SubSubCategoryDetailsAdmin from "../app/pannels/public-user/components/pages/SubSubCategoryDetailsAdmin";
import TrademarkSearchPage from "../app/pannels/public-user/components/pages/TrademarkSearch";
import AdminDashboard from "../admin/Dashboard";
import ProtectedRoute from "../auth/protectedRoute";
import LoginPage from "../admin/login"; // Import your LoginPage component

function AppRoutes() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path={base.PUBLIC_PRE + "/*"} element={<PublicUserLayout />} />
                <Route path={base.EMPLOYER_PRE + "/*"} element={<EmployerLayout />} />
                <Route path={base.CANDIDATE_PRE + "/*"} element={<CandidateLayout />} />
                
                {/* Admin Routes Protected */}
                <Route path="/admin" element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/admin/add-category" element={
                    <ProtectedRoute>
                        <AddCategories />
                    </ProtectedRoute>
                } />
                <Route path="/admin/add-Subcategory" element={
                    <ProtectedRoute>
                        <AddSubCategory />
                    </ProtectedRoute>
                } />
                <Route path="/admin/add-SubSubcategory" element={
                    <ProtectedRoute>
                        <SubSubCategory />
                    </ProtectedRoute>
                } />
                <Route path="/admin/subsubcategory-details/:id" element={
                    <ProtectedRoute>
                        <SubSubCategoryDetailsAdmin />
                    </ProtectedRoute>
                } />

                {/* Public Routes */}
                <Route path="/subsubcategory/:id" element={<SubSubCategoryDetails />} />
                <Route path="/trademark-search" element={<TrademarkSearchPage />} />
                <Route path="/search" element={<GlobalSearchBar />} />
            </Routes>
        </AuthProvider>
    );
}

export default AppRoutes;