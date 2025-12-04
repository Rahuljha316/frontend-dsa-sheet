
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Topics.css"; 

const BASE_APP = import.meta.env.VITE_BASE_URL;

const Topics = () => {
    const [categories, setCategories] = useState([]);
    const [completed, setCompleted] = useState([]);
    const [openCategory, setOpenCategory] = useState(null); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    
    const isCompleted = (categoryId, subtopicId) => {
        
        const targetCategoryId = categoryId ? categoryId.toString() : null;
        const targetSubtopicId = subtopicId ? subtopicId.toString() : null;

        if (!targetCategoryId || !targetSubtopicId) return false;

        return completed.some(
            (p) => 
                p.categoryId.toString() === targetCategoryId && 
                p.subtopicId.toString() === targetSubtopicId
        );
    };

    
    const handleCheckboxChange = async (categoryId, subtopicId, isCurrentlyCompleted) => {
        const token = localStorage.getItem("token");
        
        
        const categoryIdStr = categoryId.toString();
        const subtopicIdStr = subtopicId.toString();
        
        const originalCompleted = completed; 
        let newCompletedProgress;
        const action = isCurrentlyCompleted ? 'REMOVE' : 'ADD';
        
        const progressItem = { categoryId: categoryIdStr, subtopicId: subtopicIdStr }; 

        
        if (isCurrentlyCompleted) {
            newCompletedProgress = completed.filter(
                (p) => !(p.categoryId.toString() === categoryIdStr && p.subtopicId.toString() === subtopicIdStr)
            );
        } else {
            newCompletedProgress = [...completed, progressItem];
        }
        setCompleted(newCompletedProgress); 

        
        
        try {
            const res = await axios.post(`${BASE_APP}/topics/progress`, {
                categoryId: categoryIdStr,
                subtopicId: subtopicIdStr,
                action: action, 
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            
            
            if (res.data && res.data.newProgress) {
                
                setCompleted(res.data.newProgress.map(p => ({
                    categoryId: p.categoryId.toString(),
                    subtopicId: p.subtopicId.toString()
                })));
            } else {
                 
                 fetchData();
            }
            
        } catch (err) {
            console.error('Failed to update progress:', err);
            
            setCompleted(originalCompleted); 
            alert('Failed to update progress on the server. Please try again.');
        }
    };


    const fetchData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem("token"); 

            const res = await axios.get(`${BASE_APP}/topics`, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            setCategories(res.data.categories);
            
            
            setCompleted(res.data.completed.map(p => ({
                categoryId: p.categoryId.toString(),
                subtopicId: p.subtopicId.toString()
            })));
            
            if (res.data.categories.length > 0) {
                setOpenCategory(res.data.categories[0]._id);
            }
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch data.');
            setLoading(false);
            console.error("Error fetching:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
   
    const toggleAccordion = (categoryId) => {
        setOpenCategory(prevId => (prevId === categoryId ? null : categoryId));
    };

    if (loading) return <div className="loading-message">Loading topics...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;

    return (
        <div className="topics-page-container">
            <h1 className="topics-main-title">Topics</h1>
            <p className="topics-subtitle">Explore these exciting topics!</p>

            <div className="accordion-container">
                {categories.map((category) => {
                    const isOpen = category._id === openCategory;
                    
                    
                    const subtopics = category.subtopics || [];
                    const allDone = subtopics.length > 0 && subtopics.every(subtopic => 
                        isCompleted(category._id, subtopic._id)
                    );
                    const categoryStatus = allDone ? "Done" : "Pending"; 

                    return (
                        <div key={category._id} className="category-accordion">
                            
                            <div 
                                className={`category-header status-${categoryStatus.toLowerCase()}`}
                                onClick={() => toggleAccordion(category._id)}
                            >
                                <span>{category.title}</span>
                                <span className={`status-badge`}>{categoryStatus}</span>
                                <span className={`arrow-icon ${isOpen ? 'up' : 'down'}`}>&#9660;</span>
                            </div>

                            
                            {isOpen && (
                                <div className="subtopics-content">
                                    <h3 className="subtopics-title">Sub Topics</h3>
                                    <div className="table-container">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Name</th>
                                                    <th>LeetCode Link</th>
                                                    <th>YouTube Link</th>
                                                    <th>Article Link</th>
                                                    <th>Level</th>
                                                    <th>Status</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {subtopics.map((subtopic) => {
                                                    const isChecked = isCompleted(category._id, subtopic._id);
                                                    const status = isChecked ? "Done" : "Pending";
                                                    
                                                    return (
                                                        <tr key={subtopic._id}>
                                                            <td className="subtopic-name-cell">
                                                                <input 
                                                                    type="checkbox" 
                                                                    id={`check-${subtopic._id}`} 
                                                                    checked={isChecked}
                                                                    onChange={() => handleCheckboxChange(category._id, subtopic._id, isChecked)} 
                                                                />
                                                                <label htmlFor={`check-${subtopic._id}`}>{subtopic.name}</label>
                                                            </td>
                                                            <td><a href={subtopic.leetCodeLink} target="_blank" rel="noopener noreferrer">Practise</a></td>
                                                            <td><a href={subtopic.youtubeLink} target="_blank" rel="noopener noreferrer">Watch</a></td>
                                                            <td><a href={subtopic.articleLink} target="_blank" rel="noopener noreferrer">Read</a></td>
                                                            <td className={`level-cell level-${subtopic.level.toLowerCase()}`}>{subtopic.level}</td>
                                                            <td className={`status-cell status-${status.toLowerCase()}`}>{status}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Topics;