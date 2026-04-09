import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide13Team: React.FC = () => {
    return (
        <SectionWrapper id="slide13-team" className="bg-[#FBFBFD]" pageNumber={13}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            TEAM · 대표자 및 팀 역량
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        도메인 × 기술 × 서비스, <span className="text-blue-600 underline underline-offset-8 decoration-4">'이 팀만이 해낼 수 있다'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        예일·컬럼비아 임상심리 교수 + 삼성서울병원 연구원 + AI 개발팀 = 복제 불가 3각 조합
                    </p>
                </FadeIn>

                {/* Team Cards */}
                <div className="grid grid-cols-3 gap-6 w-full mb-4">
                    {/* Person 1 */}
                    <FadeIn delay={100} className="h-full">
                        <GlassCard className="bg-white border-t-8 border-t-gray-800 border-gray-200 rounded-[2rem] shadow-md p-6 relative flex flex-col h-full">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-4 -mt-4 opacity-50 z-0"></div>
                            
                            <div className="flex items-center gap-3 mb-4 relative z-10 border-b border-gray-100 pb-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 text-[32px] border border-gray-200 shadow-inner">
                                    <i className="fa-solid fa-user-tie"></i>
                                </div>
                                <div>
                                    <h3 className="text-[22px] font-black text-gray-900">최기홍 교수</h3>
                                    <div className="bg-gray-800 text-white text-[16px] px-2 py-0.5 rounded mt-1 inline-block font-bold">임상 도메인 총괄</div>
                                </div>
                            </div>
                            
                            <ul className="text-[16px] text-gray-700 leading-relaxed font-medium flex flex-col gap-3 relative z-10 flex-1">
                                <li className="flex items-start gap-3"><i className="fa-solid fa-graduation-cap text-gray-400 mt-1"></i> 고려대 심리학부 교수</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-building-columns text-gray-400 mt-1"></i> 네브래스카 대학 심리학 박사</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-hospital text-gray-400 mt-1"></i> 예일대 병원 연구교수<br/><span className="text-gray-400 text-[16px]">컬럼비아 대학병원 펠로우</span></li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-award text-blue-600 mt-1"></i> 풀브라이트 장학생</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-sitemap text-gray-400 mt-1"></i> 한국심리학회 부회장 / MINDEEP 센터장</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-medal text-gray-400 mt-1"></i> 보건복지부 + 통일부 장관 표창<br/><span className="text-gray-400 text-[16px]">석탑연구상 4회 수상</span></li>
                            </ul>
                        </GlassCard>
                    </FadeIn>

                    {/* Person 2 */}
                    <FadeIn delay={200} className="h-full">
                        <GlassCard className="bg-white border-t-8 border-t-blue-500 border-gray-200 rounded-[2rem] shadow-md p-6 relative flex flex-col h-full">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 opacity-50 z-0"></div>
                            
                            <div className="flex items-center gap-3 mb-4 relative z-10 border-b border-gray-100 pb-4">
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-400 text-[32px] border border-blue-100 shadow-inner">
                                    <i className="fa-solid fa-user-doctor"></i>
                                </div>
                                <div>
                                    <h3 className="text-[22px] font-black text-gray-900">박용천 연구교수</h3>
                                    <div className="bg-blue-500 text-white text-[16px] px-2 py-0.5 rounded mt-1 inline-block font-bold">임상 개발 CTO</div>
                                </div>
                            </div>
                            
                            <ul className="text-[16px] text-gray-700 leading-relaxed font-medium flex flex-col gap-3 relative z-10 flex-1">
                                <li className="flex items-start gap-3"><i className="fa-solid fa-graduation-cap text-blue-400 mt-1"></i> 임상 및 상담심리학 박사</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-hospital text-blue-400 mt-1"></i> 삼성서울병원 정신건강의학과</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-id-badge text-blue-400 mt-1"></i> 임상심리전문가 (한국심리학회 공인)</li>
                            </ul>
                        </GlassCard>
                    </FadeIn>

                    {/* Team 3 */}
                    <FadeIn delay={300} className="h-full">
                        <GlassCard className="bg-white border-t-8 border-t-indigo-500 border-gray-200 rounded-[2rem] shadow-md p-6 relative flex flex-col h-full">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-4 -mt-4 opacity-50 z-0"></div>
                            
                            <div className="flex items-center gap-3 mb-4 relative z-10 border-b border-gray-100 pb-4">
                                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-indigo-400 text-[32px] border border-indigo-100 shadow-inner">
                                    <i className="fa-solid fa-code"></i>
                                </div>
                                <div>
                                    <h3 className="text-[22px] font-black text-gray-900">이트라이브</h3>
                                    <div className="bg-blue-600 text-white text-[16px] px-2 py-0.5 rounded mt-1 inline-block font-bold">기술 & 서비스 파트너</div>
                                </div>
                            </div>
                            
                            <ul className="text-[16px] text-gray-700 leading-relaxed font-medium flex flex-col gap-3 relative z-10 flex-1">
                                <li className="flex items-start gap-3"><i className="fa-solid fa-microchip text-indigo-400 mt-1"></i> AI/LLM 파인튜닝 전문</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-database text-indigo-400 mt-1"></i> 14만건 데이터 수집·가공·학습 수행</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-mobile-screen text-indigo-400 mt-1"></i> iOS/Android 네이티브 앱 개발</li>
                                <li className="flex items-start gap-3"><i className="fa-solid fa-server text-indigo-400 mt-1"></i> 자체 LLM 서버 보유 및 아키텍처 운영</li>
                            </ul>
                        </GlassCard>
                    </FadeIn>
                </div>

                {/* Bottom Panels */}
                <div className="grid grid-cols-2 gap-6 w-full">
                    <FadeIn delay={400}>
                        <GlassCard className="bg-gradient-to-r from-gray-900 to-gray-800 border-0 text-white rounded-2xl p-6 h-full flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute -right-4 -bottom-4 opacity-10 text-[80px] text-white pointer-events-none">
                                <i className="fa-solid fa-link"></i>
                            </div>
                            <h4 className="text-[20px] font-black text-yellow-400 mb-3 relative z-10 flex items-center gap-2">
                                <i className="fa-solid fa-star"></i> 3각 조합 = 복제 불가 진입장벽
                            </h4>
                            <p className="text-gray-300 text-[16px] font-medium leading-relaxed relative z-10 word-keep">
                                세계적 수준의 <span className="text-white font-bold underline decoration-yellow-400 decoration-2">임상 도메인 전문성</span>에 14만건 데이터를 다루는 <span className="text-white font-bold underline decoration-yellow-400 decoration-2">AI 기술력</span>, 그리고 상용 서비스를 운영하는 <span className="text-white font-bold underline decoration-yellow-400 decoration-2">IT 서비스 역량</span>이 결합된 유일한 팀.
                            </p>
                        </GlassCard>
                    </FadeIn>

                    <FadeIn delay={500}>
                        <GlassCard className="bg-gray-50 border border-gray-200 rounded-2xl p-6 h-full flex flex-col justify-between">
                            <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-3">
                                <h4 className="text-[16px] font-black text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-user-plus text-blue-500"></i> 이후 핵심 채용 계획
                                </h4>
                                <span className="bg-white text-gray-500 text-[16px] font-bold px-3 py-1 rounded border border-gray-200 shadow-sm">TIPS 자금 연계</span>
                            </div>
                            
                            <div className="flex gap-3 mb-4">
                                <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex-1 text-center shadow-sm">
                                    <div className="font-black text-gray-800 text-[16px]">AI 엔지니어</div>
                                    <div className="text-gray-400 font-bold text-[16px] mt-1">1명</div>
                                </div>
                                <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex-1 text-center shadow-sm">
                                    <div className="font-black text-gray-800 text-[16px]">시니어 UX 리서처</div>
                                    <div className="text-gray-400 font-bold text-[16px] mt-1">1명</div>
                                </div>
                                <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex-1 text-center shadow-sm">
                                    <div className="font-black text-gray-800 text-[16px]">사업 개발</div>
                                    <div className="text-gray-400 font-bold text-[16px] mt-1">1명</div>
                                </div>
                            </div>
                            
                            <div className="text-right text-[16px] text-gray-500 font-bold flex items-center justify-end gap-2">
                                <i className="fa-solid fa-building-flag text-gray-400"></i> 운영사(AC): <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded">[운영사명]</span>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>
            </div>
        </SectionWrapper>
    );
};
