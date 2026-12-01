const fs = require('fs');
let code = fs.readFileSync('src/pages/AdminDashboard.jsx', 'utf8');

const replacement = `                   {/* Verification DOC */}
                   <section>
                      <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Verification Document</h4>
                      {reviewingScholarship.document_url ? (
                        <div className="space-y-3">
                           <a 
                             href={
                               reviewingScholarship.document_url
                                 ? reviewingScholarship.document_url.replace('/image/upload/fl_attachment/', '/image/upload/').replace(/\\.pdf(\\?.*)?$/i, '.jpg$1')
                                 : '#'
                             } 
                             target="_blank" 
                             rel="noreferrer"
                             className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl hover:border-indigo-300 hover:shadow-md transition-all group cursor-pointer"
                           >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                </div>
                                <div>
                                   <p className="text-sm font-black text-gray-900 leading-none">Official Verification Payload</p>
                                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5">View attached document</p>
                                </div>
                              </div>
                              <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-all">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                              </div>
                           </a>
                           {reviewingScholarship.document_url.includes('/image/upload/') && reviewingScholarship.document_url.toLowerCase().endsWith('.pdf') && (
                              <p className="text-[10px] text-gray-400 font-bold px-2">
                                Note: Rendered as an image due to strict PDF security. New uploads render natively.
                              </p>
                           )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 p-4 bg-red-50/50 border border-red-100 rounded-2xl">
                           <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                           <div>
                             <p className="text-xs font-black text-red-700">No verification document attached</p>
                             <p className="text-[10px] font-semibold text-red-500 mt-0.5">Proceed with extreme caution.</p>
                           </div>
                        </div>
                      )}
                   </section>
                   
                   {/* Divider */}
                   <div className="h-px w-full bg-gray-100 my-2"></div>

                   {/* Rejection Context */}
                   <section>
                      <h4 className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        Admin Feedback <span className="px-2 py-0.5 bg-gray-100 rounded text-gray-400 text-[9px]">Optional unless rejecting</span>
                      </h4>
                      <textarea 
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Provide reasons if rejecting this application..."
                        className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-sm font-medium text-gray-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all min-h-[100px] resize-y shadow-sm"
                      />
                   </section>
                </div>

                {/* Footer Controls */}
                <div className="p-6 bg-white border-t border-gray-100 flex gap-4">
                   <button 
                      disabled={isSubmitting}
                      onClick={() => handleUpdateStatus(reviewingScholarship.id, 'rejected')}
                      className="px-8 py-3 bg-white border border-gray-200 text-gray-600 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all disabled:opacity-50"
                   >
                      Reject
                   </button>
                   <button 
                      disabled={isSubmitting}
                      onClick={async () => {
                        await handleUpdateStatus(reviewingScholarship.id, 'approved');
                        if(window.confirm("Approved! Would you like to view the live portal?")) {
                           window.location.href = "/student-recommendations";
                        }
                      }}
                      className="flex-1 px-8 py-3 bg-gray-900 border border-transparent text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-600 shadow-xl shadow-gray-200 transition-all disabled:opacity-50"
                   >
                      Approve Application
                   </button>
                </div>

             </div>
          </div>
        )}`;

const topIndex = code.indexOf('                   <section>\n                      <label className="block text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-3">Provider Verification Document</label>');
const bottomIndex = code.indexOf('        )}\n\n      </div>');

if(topIndex > -1 && bottomIndex > -1) {
  code = code.slice(0, topIndex) + replacement + '\n' + code.slice(bottomIndex);
  fs.writeFileSync('src/pages/AdminDashboard.jsx', code);
  console.log('SUCCESS');
} else {
  console.log('FAILED TO FIND INDICES');
}
