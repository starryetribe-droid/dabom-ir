import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide14Funding: React.FC = () => {
    return (
        <SectionWrapper id="slide14-funding" className="bg-[#F8F9FA]" pageNumber={14}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            FUNDING · 자금 운용 계획
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        R&D 70%에 집중 투자, <span className="text-blue-600 underline underline-offset-8 decoration-4">'기술 고도화가 최우선'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mt-4">
                        TIPS 5억원 + 엔젤 1억원 — 각 항목이 구체적 마일스톤과 직결
                    </p>
                </FadeIn>

                <div className="flex flex-col xl:flex-row gap-6 w-full h-full">
                    {/* TIPS Table */}
                    <FadeIn delay={100} className="w-full xl:w-[60%] flex flex-col">
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-6 flex flex-col h-full relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-bl-full -mr-10 -mt-5 opacity-50 z-0 pointer-events-none"></div>
                            
                            <div className="flex items-center justify-between mb-6 relative z-10">
                                <h3 className="text-[20px] font-black text-gray-900 flex items-center gap-2">
                                    <i className="fa-solid fa-sack-dollar text-blue-600"></i> TIPS 5억원 사용 계획
                                </h3>
                                <div className="bg-gray-50 text-blue-600 border border-blue-200 font-bold px-4 py-1.5 rounded-full text-[16px]">
                                    R&D 비중: 70% 집중
                                </div>
                            </div>
                            
                            <div className="flex-1 flex flex-col relative z-10">
                                <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_2fr] bg-gray-50/50 border-b-2 border-blue-200 p-3 text-[16px] font-black text-gray-700">
                                    <div>항목</div>
                                    <div className="text-center">비율</div>
                                    <div className="text-center">금액</div>
                                    <div className="pl-4">연결 마일스톤</div>
                                </div>
                                
                                <div className="flex flex-col divide-y divide-gray-100 flex-1">
                                    {/* Row 1: AI */}
                                    <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_2fr] p-4 items-center bg-gray-50/30">
                                        <div className="font-bold text-gray-900 text-[16px] flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-600"></div> AI 모델 고도화
                                        </div>
                                        <div className="text-center font-black text-[20px] text-blue-600">35%</div>
                                        <div className="text-center font-bold text-[16px] text-gray-700 font-mono">1.75억</div>
                                        <div className="pl-4 text-[16px] text-gray-600 font-medium leading-relaxed">
                                            6개월: 경량화 배포<br/>12개월: 온-디바이스<br/>18개월: Speech to Speech
                                        </div>
                                    </div>
                                    
                                    {/* Row 2: Clinical */}
                                    <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_2fr] p-4 items-center">
                                        <div className="font-bold text-gray-900 text-[16px] flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500"></div> 임상 효과 검증 확대
                                        </div>
                                        <div className="text-center font-black text-[20px] text-blue-600">20%</div>
                                        <div className="text-center font-bold text-[16px] text-gray-700 font-mono">1.0억</div>
                                        <div className="pl-4 text-[16px] text-gray-600 font-medium leading-relaxed">
                                            6개월: 표본 N=100 확보<br/>12개월: 추가 논문 출판
                                        </div>
                                    </div>

                                    {/* Row 3: Service */}
                                    <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_2fr] p-4 items-center">
                                        <div className="font-bold text-gray-900 text-[16px] flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-600"></div> 서비스 고도화&인프라
                                        </div>
                                        <div className="text-center font-black text-[20px] text-blue-600">15%</div>
                                        <div className="text-center font-bold text-[16px] text-gray-700 font-mono">0.75억</div>
                                        <div className="pl-4 text-[16px] text-gray-600 font-medium leading-relaxed">
                                            6개월: B2G 시스템 연동<br/>12개월: B2B2C 파트너 탑재
                                        </div>
                                    </div>

                                    {/* Row 4: HR */}
                                    <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_2fr] p-4 items-center bg-gray-50">
                                        <div className="font-bold text-gray-900 text-[16px] flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-gray-400"></div> 인력 채용
                                        </div>
                                        <div className="text-center font-black text-[20px] text-gray-600">20%</div>
                                        <div className="text-center font-bold text-[16px] text-gray-700 font-mono">1.0억</div>
                                        <div className="pl-4 text-[16px] text-gray-600 font-medium leading-relaxed">
                                            3개월: AI/UX/DB 핵심 인력 온보딩
                                        </div>
                                    </div>

                                    {/* Row 5: MKT */}
                                    <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_2fr] p-4 items-center">
                                        <div className="font-bold text-gray-900 text-[16px] flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-yellow-400"></div> 사업화 & 마케팅
                                        </div>
                                        <div className="text-center font-black text-[20px] text-gray-600">10%</div>
                                        <div className="text-center font-bold text-[16px] text-gray-700 font-mono">0.5억</div>
                                        <div className="pl-4 text-[16px] text-gray-600 font-medium leading-relaxed">
                                            12개월: B2B 기관 20개소 확장 마케팅
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Timeline & Angel */}
                    <div className="w-full xl:w-[40%] flex flex-col gap-6">
                        <FadeIn delay={200} className="flex-1">
                            <GlassCard className="bg-gray-900 text-white border-0 rounded-[2rem] shadow-lg p-6 h-full flex flex-col relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-10 text-[80px]">
                                    <i className="fa-solid fa-timeline"></i>
                                </div>
                                <h3 className="text-[17px] font-black text-white mb-6 relative z-10 border-b border-gray-700 pb-2">
                                    <i className="fa-regular fa-calendar-check text-green-400 mr-2"></i>분기별 집행 타임라인
                                </h3>
                                
                                <div className="flex-1 flex flex-col justify-center gap-5 relative z-10">
                                    {/* Q1 */}
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-gray-600 flex items-center justify-center font-black text-gray-400 group-hover:border-blue-200 group-hover:text-green-400 transition-colors shadow-inner">Q1</div>
                                        <div className="w-16 bg-gray-800 rounded font-mono text-[16px] text-center py-1 font-bold text-gray-400">누적 30%</div>
                                        <div className="flex-1 text-[16px] text-gray-300 font-medium">인력 채용 <span className="text-gray-500 text-[16px] mx-1">▼</span> AI 착수 <span className="text-gray-500 text-[16px] mx-1">▼</span> 임상 시작</div>
                                    </div>
                                    
                                    {/* Q2 */}
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-gray-600 flex items-center justify-center font-black text-gray-300 group-hover:border-blue-200 group-hover:text-green-400 transition-colors shadow-inner">Q2</div>
                                        <div className="w-16 bg-gray-800 rounded font-mono text-[16px] text-center py-1 font-bold text-gray-300">누적 55%</div>
                                        <div className="flex-1 text-[16px] text-gray-200 font-medium word-keep">경량화 배포 <span className="text-gray-500 text-[16px] mx-1">▼</span> B2G <span className="text-gray-500 text-[16px] mx-1">▼</span> N=100</div>
                                    </div>

                                    {/* Q3 */}
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-blue-200 flex items-center justify-center font-black text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]">Q3</div>
                                        <div className="w-16 bg-gray-800 rounded font-mono text-[16px] text-center py-1 font-black text-green-400">누적 80%</div>
                                        <div className="flex-1 text-[16px] text-white font-bold word-keep">온-디바이스 <span className="text-gray-500 text-[16px] mx-1">▼</span> B2B2C <span className="text-gray-500 text-[16px] mx-1">▼</span> 기관 영업</div>
                                    </div>

                                    {/* Q4 */}
                                    <div className="flex items-center gap-6 group">
                                        <div className="w-12 h-12 rounded-full bg-blue-600 border-2 border-blue-200 flex items-center justify-center font-black text-gray-900 shadow-[0_0_15px_rgba(74,222,128,0.4)]">Q4</div>
                                        <div className="w-16 bg-green-900/50 rounded font-mono text-[16px] text-center py-1 font-black text-green-300 border border-green-800">100%</div>
                                        <div className="flex-1 text-[16px] text-white font-black word-keep">심리 평가 PT <span className="text-gray-500 text-[16px] mx-1">▶</span> <span className="text-yellow-400">시리즈 A 준비</span></div>
                                    </div>
                                </div>
                            </GlassCard>
                        </FadeIn>

                        <FadeIn delay={300}>
                            <GlassCard className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-blue-200 rounded-2xl shadow-sm p-6 flex flex-col justify-center h-full">
                                <h3 className="text-[16px] font-black text-blue-600 mb-4 flex items-center justify-center gap-2 border-b border-blue-200 pb-2">
                                    <i className="fa-solid fa-seedling text-blue-600"></i> 엔젤 투자금 1억+ 초기관여 사용
                                </h3>
                                
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="bg-white border text-center border-yellow-100 p-3 rounded-xl shadow-sm hover:-translate-y-1 transition-transform">
                                        <div className="font-black text-[20px] text-blue-600 mb-1">50%</div>
                                        <div className="text-[16px] font-bold text-gray-700">초기 운영비</div>
                                    </div>
                                    <div className="bg-white border text-center border-yellow-100 p-3 rounded-xl shadow-sm hover:-translate-y-1 transition-transform">
                                        <div className="font-black text-[20px] text-blue-600 mb-1">30%</div>
                                        <div className="text-[16px] font-bold text-gray-700">임상 시장 검증</div>
                                    </div>
                                    <div className="bg-white border text-center border-yellow-100 p-3 rounded-xl shadow-sm hover:-translate-y-1 transition-transform">
                                        <div className="font-black text-[20px] text-blue-600 mb-1">20%</div>
                                        <div className="text-[16px] font-bold text-gray-700">법무/IP 확보</div>
                                    </div>
                                </div>
                            </GlassCard>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};
