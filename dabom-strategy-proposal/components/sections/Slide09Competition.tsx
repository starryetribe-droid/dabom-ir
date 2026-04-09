import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide09Competition: React.FC = () => {
    return (
        <SectionWrapper id="slide09-competition" className="bg-[#FBFBFD]" pageNumber={9}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            COMPETITION · 경쟁 분석
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        시니어 정서케어 × AI 훈련 코치, 이 교차 영역에 <span className="text-blue-600 underline underline-offset-8 decoration-4">'경쟁자가 없다'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        블루오션 포지셔닝 — AI가 직접 훈련을 수행하는 유일한 구조
                    </p>
                </FadeIn>

                <div className="grid grid-cols-2 gap-8 w-full mb-4">
                    {/* Map 1: Category */}
                    <FadeIn delay={100}>
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-md p-6 h-[320px] flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-full -mr-10 -mt-5 opacity-50 z-0"></div>
                            <h3 className="text-[20px] font-black text-gray-900 mb-6 relative z-10 flex items-center gap-2">
                                <i className="fa-solid fa-map-location-dot text-blue-600"></i> 서비스 카테고리 포지셔닝
                            </h3>
                            
                            <div className="flex-1 relative border-l-2 border-b-2 border-gray-300 ml-8 mb-4 z-10">
                                {/* Axes Labels */}
                                <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 text-[16px] font-bold text-gray-500 w-24 text-center">정서 ↔ 인지</div>
                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[16px] font-bold text-gray-500">전문적 ↔ 일상적</div>

                                {/* Y-axis Labels inner */}
                                <div className="absolute -left-20 top-[15%] text-[16px] font-bold text-gray-400 text-right w-16">인지 중심</div>
                                <div className="absolute -left-20 top-[50%] -translate-y-1/2 text-[16px] font-bold text-blue-600 text-right w-16">정서+인지</div>
                                <div className="absolute -left-20 top-[85%] text-[16px] font-bold text-gray-400 text-right w-16">정서 중심</div>

                                {/* X-axis Labels inner */}
                                <div className="absolute bottom-[-24px] left-[15%] -translate-x-1/2 text-[16px] font-bold text-gray-400">전문적</div>
                                <div className="absolute bottom-[-24px] right-[15%] translate-x-1/2 text-[16px] font-bold text-gray-400">일상적</div>

                                {/* Plot points */}
                                <div className="absolute left-[20%] top-[15%] -translate-x-1/2 -translate-y-1/2 bg-gray-100 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-[16px] font-bold shadow-sm">
                                    실비아헬스
                                </div>
                                <div className="absolute right-[20%] top-[15%] translate-x-1/2 -translate-y-1/2 bg-gray-100 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-[16px] font-bold shadow-sm">
                                    BrainHQ
                                </div>
                                
                                <div className="absolute left-[15%] bottom-[15%] -translate-x-1/2 translate-y-1/2 bg-gray-100 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-[16px] font-bold shadow-sm">
                                    마카/트로 (상담)
                                </div>
                                <div className="absolute right-[20%] bottom-[15%] translate-x-1/2 translate-y-1/2 bg-gray-100 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-[16px] font-bold shadow-sm">
                                    디스턴싱 (CBT)
                                </div>

                                {/* DABOM Point */}
                                <div className="absolute left-[15%] top-[50%] -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-3 rounded-xl text-[16px] font-black shadow-lg shadow-blue-200 border-2 border-white transform scale-110 flex items-center gap-2 z-20 animate-pulse">
                                    <i className="fa-solid fa-star text-yellow-300"></i> 다봄 (블루오션)
                                </div>
                                
                                {/* Dashed lines for DABOM */}
                                <div className="absolute left-0 top-[50%] w-[15%] border-b border-dashed border-blue-200 z-0"></div>
                                <div className="absolute left-[15%] top-[50%] h-[50%] border-l border-dashed border-blue-200 z-0"></div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Map 2: AI Autonomy */}
                    <FadeIn delay={200}>
                         <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-md p-6 h-[320px] flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-full -mr-10 -mt-5 opacity-50 z-0"></div>
                            <h3 className="text-[20px] font-black text-gray-900 mb-6 relative z-10 flex items-center gap-2">
                                <i className="fa-solid fa-robot text-blue-600"></i> AI 챗봇의 개입 수준 (자율성)
                            </h3>
                            
                            <div className="flex-1 flex flex-col justify-between relative z-10 py-4">
                                <div className="absolute left-6 top-4 bottom-4 w-1 bg-gradient-to-b from-teal-400 via-indigo-300 to-gray-200 rounded-full"></div>
                                
                                {/* High */}
                                <div className="flex items-center ml-12 relative group">
                                    <div className="absolute -left-[30px] w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10"></div>
                                    <div className="bg-gray-50 text-blue-600 font-bold text-[16px] px-3 py-1 rounded border border-blue-200 w-20 text-center mr-4">높음</div>
                                    <div className="bg-blue-600 text-white font-black text-[16px] px-6 py-3 rounded-xl shadow-md border border-blue-200 w-full flex justify-between items-center transform transition-transform group-hover:scale-105">
                                        <span>★ 다봄</span>
                                        <span className="text-teal-100 font-medium text-[16px] bg-blue-600/50 px-2 py-1 rounded">훈련 코치 (직접 수행)</span>
                                    </div>
                                </div>
                                
                                {/* Medium */}
                                <div className="flex items-center ml-12 relative opacity-70">
                                    <div className="absolute -left-[30px] w-4 h-4 rounded-full bg-indigo-400 border-4 border-white shadow-sm z-10"></div>
                                    <div className="bg-gray-50 text-blue-600 font-bold text-[16px] px-3 py-1 rounded border border-blue-200 w-20 text-center mr-4">중간</div>
                                    <div className="bg-white border border-gray-200 text-gray-700 font-bold text-[16px] px-5 py-3 rounded-xl shadow-sm w-full flex justify-between items-center">
                                        <span>트로스트 티티</span>
                                        <span className="text-gray-500 font-medium text-[16px]">게이트키퍼 (사전진단)</span>
                                    </div>
                                </div>
                                
                                {/* Low */}
                                <div className="flex items-center ml-12 relative opacity-50">
                                    <div className="absolute -left-[30px] w-4 h-4 rounded-full bg-gray-400 border-4 border-white shadow-sm z-10"></div>
                                    <div className="bg-gray-100 text-gray-600 font-bold text-[16px] px-3 py-1 rounded border border-gray-200 w-20 text-center mr-4">낮음</div>
                                    <div className="bg-white border border-gray-200 text-gray-700 font-bold text-[16px] px-5 py-3 rounded-xl shadow-sm w-full flex justify-between items-center">
                                        <span>마인드카페 로니</span>
                                        <span className="text-gray-500 font-medium text-[16px]">보조자 (전문가 지원)</span>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>

                {/* Bottom - Competitive Edge */}
                <FadeIn delay={300}>
                    <div className="bg-gray-900 rounded-[2rem] p-6 shadow-lg flex flex-col gap-6 relative overflow-hidden">
                        <div className="absolute -right-10 -bottom-10 opacity-10 text-[100px] text-white">
                            <i className="fa-solid fa-shield-halved"></i>
                        </div>
                        
                        <div className="flex items-center gap-6 border-b border-gray-700 pb-4 relative z-10">
                            <div className="bg-blue-600/20 text-teal-400 w-12 h-12 flex items-center justify-center rounded-xl text-[20px] shrink-0 border border-blue-200/30">
                                <i className="fa-solid fa-crown"></i>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-[20px] mb-1">경쟁 우위 지속성 (해자)</h4>
                                <p className="text-gray-400 text-[16px] font-medium word-keep">
                                    <span className="text-teal-300 font-bold">14만건 데이터 (재현 불가)</span> + 고려대 독점 협력 + 특허 4건
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-6 pt-2 relative z-10">
                            <div className="bg-blue-500/20 text-blue-400 w-12 h-12 flex items-center justify-center rounded-xl text-[20px] shrink-0 border border-blue-500/30">
                                <i className="fa-solid fa-tower-cell"></i>
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-[20px] mb-1">통신사 진입 (SKT/KT/LGU+) = 위협보다 시장 확대 기회</h4>
                                <p className="text-gray-400 text-[16px] font-medium word-keep">
                                    통신사 시니어 케어는 단순 안부/알림 위주. 다봄의 임상 기반 전문 콘텐츠(정서+인지)는 훌륭한 <span className="text-white bg-gray-800 px-2 py-0.5 rounded">탑재용 모듈(B2B2C)</span>로 작동 가능.
                                </p>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </SectionWrapper>
    );
};
