/* Single source of truth for recruitment resume labels, files and descriptions. */
(function(root){
 'use strict';
 const config={defaultId:'general',resumes:[
  {id:'general',name:'General Civil Engineer',path:'assets/resumes/Ruzzel_Dulay_General_Civil_Engineer_Resume.pdf',description:'Balanced profile covering structural drafting and modeling, project controls, estimating and practical workflow automation.'},
  {id:'structural',name:'Junior Structural Engineer',path:'assets/resumes/Ruzzel_Dulay_Junior_Structural_Engineer_Resume.pdf',description:'Emphasizes structural modeling and drafting, seismic research and a current personal design refresher.'},
  {id:'graduate',name:'Graduate Engineer',path:'assets/resumes/Ruzzel_Dulay_Graduate_Engineer_Resume.pdf',description:'Early-career profile covering project documentation, coordination, structural work and ongoing professional development.'},
  {id:'cost',name:'Cost Engineer',path:'assets/resumes/Ruzzel_Dulay_Cost_Engineer_Cost_Control_Resume.pdf',description:'Focuses on project cost monitoring, variance follow-up, billings, retention and reporting.'},
  {id:'quantity',name:'Quantity Surveyor',path:'assets/resumes/Ruzzel_Dulay_Quantity_Surveyor_Cost_Estimator_Resume.pdf',description:'Focuses on drawing-based quantity takeoffs, estimating, itemized proposals and cost documentation.'},
  {id:'automation',name:'Civil Engineering + Automation Hybrid',path:'assets/resumes/Ruzzel_Dulay_Civil_Engineering_Automation_Resume.pdf',description:'Connects civil engineering tasks with Excel/VBA and practical workflow automation.'}
 ]};
 root.PortfolioResumes=config;if(typeof module==='object'&&module.exports)module.exports=config;
})(typeof window==='object'?window:globalThis);
