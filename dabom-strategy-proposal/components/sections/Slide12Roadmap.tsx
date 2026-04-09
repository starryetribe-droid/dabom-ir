import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide12Roadmap: React.FC = () => {
    return (
        <SectionWrapper id="slide12-roadmap" className="bg-[#F8F9FA]" pageNumber={12}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            ROADMAP · 사업화 전략
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        투자 후 이렇게 성장합니다, <span className="text-blue-600 underline underline-offset-8 decoration-4">'12개월 내 시리즈 A'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        기술 마일스톤 × 사업 마일스톤 — 모든 수치는 "목표"입니다.
                    </p>
                </FadeIn>

                {/* Timeline */}
                <FadeIn delay={100} className="mb-6">
                    <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-6 relative">
                        <div className="absolute top-5 bottom-5 left-1/2 -ml-px w-0.5 bg-gray-100"></div>
                        
                        <div className="grid grid-cols-[1fr_auto_1fr] grid-rows-5 gap-y-3 items-center">
                            {/* Header row */}
                            <div className="text-right pr-12 font-black text-gray-400 tracking-widest text-[16px]">기술 마일스톤</div>
                            <div></div>
                            <div className="text-left pl-12 font-black text-gray-400 tracking-widest text-[16px]">사업 마일스톤</div>
                            
                            {/* Row 1 */}
                            <div className="text-right pr-12 flex flex-col justify-center h-full">
                                <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-2xl ml-auto min-w-[300px]">
                                    <div className="text-[16px] font-bold text-gray-800">TRL 7~8 달성, 앱 패키징 완료</div>
                                </div>
                            </div>
                            <div className="w-20 flex justify-center items-center relative">
                                <div className="absolute w-full h-0.5 bg-gray-200"></div>
                                <div className="w-12 h-12 bg-gray-900 border-4 border-white text-white rounded-full flex flex-col items-center justify-center font-black text-[16px] z-10 shadow-lg">현재</div>
                            </div>
                            <div className="text-left pl-12 flex flex-col justify-center h-full">
                                <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-2xl mr-auto min-w-[300px]">
                                    <div className="text-[16px] font-bold text-gray-800">5개 기관 파일럿 실시, 공공 파트너십 구축</div>
                                </div>
                            </div>

                            {/* Row 2 */}
                            <div className="text-right pr-12 flex flex-col justify-center h-full">
                                <div className="bg-blue-50/50 border border-blue-100 px-4 py-2 rounded-2xl ml-auto min-w-[300px]">
                                    <div className="text-[16px] font-bold text-blue-900">경량화 AI 모델 1차 배포</div>
                                    <div className="text-[16px] text-gray-500 mt-1">임상 N=100 규모 확대</div>
                                </div>
                            </div>
                            <div className="w-20 flex justify-center items-center relative">
                                <div className="absolute w-full h-0.5 bg-gray-200"></div>
                                <div className="w-12 h-12 bg-blue-100 border-4 border-white text-blue-600 rounded-full flex flex-col items-center justify-center font-black text-[16px] z-10 shadow-md transform hover:scale-110 transition-transform">+6 M</div>
                            </div>
                            <div className="text-left pl-12 flex flex-col justify-center h-full">
                                <div className="bg-blue-50/50 border border-blue-100 px-4 py-2 rounded-2xl mr-auto min-w-[300px]">
                                    <div className="text-[16px] font-bold text-blue-900">B2G 바우처 계약 체결</div>
                                    <div className="text-[16px] text-gray-500 mt-1">목표 MAU 1만 명 달성</div>
                                </div>
                            </div>

                            {/* Row 3 - Highlighted */}
                            <div className="text-right pr-12 flex flex-col justify-center h-full relative group">
                                <div className="bg-blue-600 border border-indigo-700 px-4 py-2 rounded-2xl ml-auto min-w-[300px] text-white shadow-md transform group-hover:-translate-x-2 transition-transform">
                                    <div className="text-[16px] font-black text-white">온-디바이스 추론 모델 완성</div>
                                </div>
                            </div>
                            <div className="w-20 flex justify-center items-center relative">
                                <div className="absolute w-full h-1 bg-blue-600"></div>
                                <div className="absolute w-full h-1 bg-blue-600 blur-sm"></div>
                                <div className="w-[56px] h-[56px] bg-blue-600 border-4 border-white text-white rounded-full flex flex-col items-center justify-center font-black text-[16px] z-10 shadow-xl shadow-blue-200 animate-pulse">+12 M</div>
                            </div>
                            <div className="text-left pl-12 flex flex-col justify-center h-full relative group">
                                <div className="bg-blue-600 border border-indigo-700 px-4 py-2 rounded-2xl mr-auto min-w-[300px] text-white shadow-md transform group-hover:translate-x-2 transition-transform">
                                    <div className="text-[16px] font-black text-white mb-1"><i className="fa-solid fa-flag text-yellow-300 mr-2"></i>시리즈 A 투자 유치</div>
                                    <div className="text-[16px] text-indigo-100">보험사 2곳 탑재 / B2B 기관 20개소 도입</div>
                                </div>
                            </div>

                            {/* Row 4 */}
                            <div className="col-span-3">
                                <div className="grid grid-cols-[1fr_auto_1fr] mt-0 border-t border-dashed border-gray-300 pt-2">
                                     <div className="text-right pr-12 flex flex-col justify-center h-full">
                                        <div className="bg-gray-50/50 border border-purple-100 px-4 py-2 rounded-2xl ml-auto min-w-[300px]">
                                            <div className="text-[16px] font-black text-blue-600">Speech to Speech 도입</div>
                                            <div className="text-[16px] text-gray-500 mt-1">자연스러운 음성 대화형 인터페이스</div>
                                        </div>
                                    </div>
                                    <div className="w-20 flex justify-center items-center relative">
                                        <div className="absolute w-full h-0.5 bg-gray-200"></div>
                                        <div className="w-12 h-12 bg-gray-50 border-4 border-white text-blue-600 rounded-full flex flex-col items-center justify-center text-center font-black text-[16px] leading-tight z-10 shadow-md">12~18<br/>M</div>
                                    </div>
                                    <div className="text-left pl-12 flex flex-col justify-center h-full">
                                        <div className="bg-gray-50/50 border border-purple-100 px-4 py-2 rounded-2xl mr-auto min-w-[300px]">
                                            <div className="text-[16px] font-bold text-gray-800">시니어 접근성 극대화</div>
                                            <div className="text-[16px] text-gray-500 mt-1">UX 초격차 차별화 달성</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </FadeIn>

                {/* Bottom - Expansion */}
                <div className="grid grid-cols-5 gap-6">
                    {/* Physical AI */}
                    <FadeIn delay={200} className="col-span-3 h-full">
                        <GlassCard className="bg-white border-t-8 border-t-orange-500 text-center border border-gray-200 rounded-[2rem] shadow-sm p-3 flex flex-col relative h-full">
                            <h3 className="text-[20px] font-black text-gray-900 mb-4 flex items-center justify-center gap-2">
                                <i className="fa-solid fa-robot text-blue-600"></i> +24개월 목표: 피지컬 AI 반려봇 확장
                            </h3>
                            <p className="text-[16px] text-gray-600 font-bold mb-2 bg-gray-50 py-1.5 rounded-xl border border-orange-100">
                                다봄 AI를 탑재하여 앱을 넘어 <span className="text-blue-600">물리적 동반자</span>로 확장합니다.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-2 flex-1 text-left">
                                <div className="border border-gray-100 p-2 rounded-xl">
                                    <div className="font-bold text-blue-600 text-[16px] mb-1">왜 반려봇인가?</div>
                                    <div className="text-[16px] text-gray-600 word-keep">앱 접근이 어려운 고령 시니어(75세+)도 음성으로 자연스럽게 소통. 물리적 존재감이 정서적 유대를 극대화.</div>
                                </div>
                                <div className="border border-gray-100 p-2 rounded-xl">
                                    <div className="font-bold text-blue-600 text-[16px] mb-1">다봄만의 차별화</div>
                                    <div className="text-[16px] text-gray-600 word-keep">단순 대화·알람 로봇(효돌, LOVOT)과 달리, RCT 검증된 자서전적 기억 훈련 프로그램이 내장된 유일한 반려봇.</div>
                                </div>
                                <div className="border border-gray-100 p-2 rounded-xl col-span-2">
                                    <div className="font-bold text-blue-600 text-[16px] mb-1 border-b border-gray-100 pb-1 flex justify-between">
                                        <span>투자 회수 관점 포인트</span>
                                        <span className="text-gray-400">TIPS 심사 매력도 ↑</span>
                                    </div>
                                    <div className="text-[16px] text-gray-700 font-bold mt-1">시니어 + AI + 제조 + 헬스케어의 강력한 융합 영역</div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Horizontal Expansion */}
                    <FadeIn delay={300} className="col-span-2 h-full">
                        <GlassCard className="bg-gray-900 border-0 text-white rounded-[2rem] shadow-sm p-3 flex flex-col relative h-full overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-800 rounded-bl-full -mr-10 -mt-5 opacity-50 z-0"></div>
                            <h3 className="text-[17px] font-black text-white mb-4 relative z-10 flex items-center justify-center gap-2 border-b border-gray-700 pb-3">
                                <i className="fa-solid fa-users text-teal-400"></i> 전연령 확장 가능성 (Long-term)
                            </h3>
                            
                            <div className="flex flex-col gap-2 flex-1 relative z-10 justify-center">
                                <div className="bg-gray-800/80 border border-gray-700 p-2 rounded-xl flex items-center gap-2">
                                    <div className="w-10 h-10 bg-teal-900/50 text-teal-400 rounded-full flex items-center justify-center text-[20px] shrink-0 border border-blue-200/30"><i className="fa-solid fa-user-tie"></i></div>
                                    <div>
                                        <div className="font-bold text-white text-[16px]">일반 성인 (30~50대)</div>
                                        <div className="text-teal-200 text-[16px]">번아웃·우울, 중년 정체감 위기 극복</div>
                                    </div>
                                </div>
                                <div className="bg-gray-800/80 border border-gray-700 p-2 rounded-xl flex items-center gap-2">
                                    <div className="w-10 h-10 bg-blue-900/50 text-blue-400 rounded-full flex items-center justify-center text-[20px] shrink-0 border border-blue-500/30"><i className="fa-solid fa-child"></i></div>
                                    <div>
                                        <div className="font-bold text-white text-[16px]">청소년 (13~19세)</div>
                                        <div className="text-blue-200 text-[16px]">학업 스트레스 관리, 자기정체성 형성 기간</div>
                                    </div>
                                </div>
                                <div className="bg-gray-800/80 border border-gray-700 p-2 rounded-xl flex items-center gap-2">
                                    <div className="w-10 h-10 bg-pink-900/50 text-pink-400 rounded-full flex items-center justify-center text-[20px] shrink-0 border border-blue-200/30"><i className="fa-solid fa-people-roof"></i></div>
                                    <div>
                                        <div className="font-bold text-white text-[16px]">가족 연결형 플랫폼</div>
                                        <div className="text-pink-200 text-[16px]">부모-자녀 간 기억 공유 → 세대 간 유대 회복</div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>
                </div>
            </div>
        </SectionWrapper>
    );
};
