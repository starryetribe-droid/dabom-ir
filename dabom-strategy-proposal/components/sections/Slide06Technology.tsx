import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SectionWrapper } from './SectionWrapper';
import { GlassCard } from '../ui/GlassCard';

export const Slide06Technology: React.FC = () => {
    return (
        <SectionWrapper id="slide06-technology" className="bg-[#F8F9FA]" pageNumber={6}>
            <div className="max-w-[1640px] mx-auto px-10 w-full h-full flex flex-col pt-12 pb-6 relative z-10">
                <FadeIn className="h-[200px] shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[16px] font-bold tracking-wider">
                            TECHNOLOGY · 핵심 기술 & IP
                        </span>
                    </div>
                    <h2 className="apple-title text-[#111] leading-snug mb-2 word-keep">
                        14만건 기억 데이터 + 이중 엔진 AI, <span className="text-blue-600 underline underline-offset-8 decoration-4">'이 데이터를 가진 팀이 세계에 없다'</span>
                    </h2>
                    <p className="text-gray-500 text-[20px] font-medium mb-5  pl-4 py-1 bg-gray-50/50 rounded-r-lg inline-block">
                        AI 아키텍처 · TRL 7~8 · 특허 4건 = 재현 불가한 기술 해자
                    </p>
                </FadeIn>

                <div className="grid grid-cols-[1fr_1.1fr] gap-8 w-full">
                    {/* Architecture Loop */}
                    <FadeIn delay={100} className="flex flex-col">
                        <h3 className="text-[20px] font-black text-gray-900 mb-4 flex items-center gap-2">
                            <i className="fa-solid fa-microchip text-blue-600"></i> AI 하이브리드 이중 엔진 아키텍처
                        </h3>
                        <GlassCard className="bg-white border border-gray-200 rounded-[2rem] shadow-sm p-4 flex flex-col items-center flex-1">
                            <div className="bg-gray-100 rounded-xl px-12 py-3 font-bold text-gray-800 border border-gray-200 z-10 shadow-sm">
                                사용자 입력 (음성/텍스트/사진)
                            </div>
                            
                            <div className="h-6 w-0.5 bg-gray-300"></div>
                            <i className="fa-solid fa-chevron-down text-gray-400 -mt-2"></i>
                            
                            <div className="w-full border-2 border-blue-200 rounded-2xl p-5 bg-gray-50/30 flex flex-col relative my-1">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-50 text-blue-600 px-4 py-1.5 rounded-full text-[16px] font-bold border border-blue-200">
                                    AI 하이브리드 엔진
                                </div>
                                
                                <div className="grid grid-cols-2 gap-6 mt-3">
                                    <div className="bg-white border border-indigo-100 rounded-xl p-4 shadow-sm h-full">
                                        <h4 className="font-bold text-blue-600 border-b border-indigo-50 pb-2 mb-2 text-center">[엔진①] Proprietary 모델</h4>
                                        <ul className="text-[16px] text-gray-600 flex flex-col gap-1">
                                            <li className="flex items-center gap-1.5"><i className="fa-solid fa-check text-indigo-400"></i> 14만건 데이터 학습</li>
                                            <li className="flex items-center gap-1.5"><i className="fa-solid fa-check text-indigo-400"></i> 4.8억원 자체 개발</li>
                                            <li className="flex items-center gap-1.5"><i className="fa-solid fa-check text-indigo-400"></i> 구체성 정량 평가</li>
                                        </ul>
                                    </div>
                                    <div className="flex items-center relative">
                                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-indigo-300 bg-white rounded-full z-10 border border-indigo-100">
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </div>
                                        <div className="bg-white border border-purple-100 rounded-xl p-4 shadow-sm w-full h-full text-center">
                                            <h4 className="font-bold text-blue-600 border-b border-purple-50 pb-2 mb-2">[엔진②] LLM 모델</h4>
                                            <ul className="text-[16px] text-gray-600 flex flex-col gap-1 text-left inline-block">
                                                <li className="flex items-center gap-1.5"><i className="fa-solid fa-check text-purple-400"></i> 맞춤형 피드백</li>
                                                <li className="flex items-center gap-1.5"><i className="fa-solid fa-check text-purple-400"></i> 파인튜닝 진행</li>
                                                <li className="flex items-center gap-1.5"><i className="fa-solid fa-check text-purple-400"></i> 공감형 대화 생성</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="mt-4 bg-gray-900 text-white text-center py-2.5 rounded-lg text-[16px] font-bold mx-8 shadow-inner flex justify-center gap-6">
                                    <span>자체 LLM 서버 운영</span>
                                    <span className="text-indigo-300"><i className="fa-solid fa-coins"></i> 토큰 비용 절감</span>
                                    <span className="text-green-300"><i className="fa-solid fa-shield-halved"></i> 데이터 보안</span>
                                </div>
                            </div>
                            
                            <div className="flex w-full px-12 justify-between items-start mt-1 relative">
                                <div className="flex flex-col items-center">
                                    <div className="h-6 w-0.5 bg-gray-300"></div>
                                    <i className="fa-solid fa-chevron-down text-gray-400 -mt-2"></i>
                                    <div className="bg-gray-50 font-bold text-blue-600 text-[16px] px-2 rounded mb-1">적합</div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="h-6 w-0.5 bg-gray-300"></div>
                                    <i className="fa-solid fa-chevron-down text-gray-400 -mt-2"></i>
                                    <div className="bg-gray-50 font-bold text-blue-600 text-[16px] px-2 rounded mb-1">부적합</div>
                                </div>
                            </div>
                            
                            <div className="flex w-full gap-6">
                                <div className="flex-1 bg-gray-50 border border-blue-200 rounded-xl p-3 text-center text-blue-600 text-[16px] font-bold shadow-sm">
                                    자연어 피드백 생성<br/><span className="text-[16px] font-normal">+ 기억 요약 저장</span>
                                </div>
                                <div className="flex-1 bg-gray-50 border border-blue-200 rounded-xl p-3 text-center text-blue-600 text-[16px] font-bold shadow-sm">
                                    추가 질문 유도<br/><span className="text-[16px] font-normal">(키워드·사진·일상 질문)</span>
                                </div>
                            </div>
                            
                            <div className="h-4 w-0.5 bg-indigo-200 mt-2"></div>
                            <div className="w-full max-w-[200px] border-b-2 border-blue-200 flex justify-center">
                                <div className="w-full border-l-2 border-r-2 border-blue-200 h-3"></div>
                            </div>
                            <div className="bg-blue-600 text-white rounded-lg px-8 py-2.5 mt-2 font-bold text-[16px] shadow-md flex items-center gap-2">
                                <i className="fa-solid fa-database"></i> 데이터 누적 → 모델 고도화 루프
                            </div>
                        </GlassCard>
                    </FadeIn>

                    {/* Right Columns (Tables) */}
                    <div className="flex flex-col gap-6">
                        <FadeIn delay={200}>
                            <h3 className="text-[20px] font-black text-gray-900 mb-4 flex items-center gap-2">
                                <i className="fa-solid fa-chart-simple text-blue-600"></i> TRL 현황 & 경쟁사 정량 비교
                            </h3>
                            <GlassCard className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden p-0">
                                <div className="grid grid-cols-[1fr_0.8fr_1fr_0.8fr_1fr_1fr_1fr] bg-gray-50 border-b border-gray-200 p-3 text-[16px] font-bold text-gray-600 text-center">
                                    <div>TRL 단계</div>
                                    <div>상태</div>
                                    <div className="border-l border-gray-200 pl-2">비교 항목</div>
                                    <div className="text-blue-600 bg-gray-50 rounded">다봄</div>
                                    <div>디스턴싱</div>
                                    <div>실비아</div>
                                    <div>마카/트로</div>
                                </div>
                                
                                <div className="grid grid-cols-[1fr_0.8fr_1fr_0.8fr_1fr_1fr_1fr] border-b border-gray-100 p-3 text-[16px] items-center text-center">
                                    <div className="bg-gray-100 rounded text-[16px] py-1 font-mono">TRL 1~5</div>
                                    <div className="text-blue-600 font-bold"><i className="fa-solid fa-check"></i> 완료</div>
                                    <div className="border-l border-gray-50 pl-2 font-bold text-gray-700">우울 개선</div>
                                    <div className="font-black text-blue-600">40%↓</div>
                                    <div className="text-gray-600">34%↓</div>
                                    <div className="text-gray-400">-</div>
                                    <div className="text-gray-400">-</div>
                                </div>
                                <div className="grid grid-cols-[1fr_0.8fr_1fr_0.8fr_1fr_1fr_1fr] border-b border-gray-100 p-3 text-[16px] items-center text-center bg-gray-50/50">
                                    <div className="bg-gray-100 rounded text-[16px] py-1 font-mono">TRL 6~7</div>
                                    <div className="text-blue-600 font-bold"><i className="fa-solid fa-check"></i> 완료</div>
                                    <div className="border-l border-gray-50 pl-2 font-bold text-gray-700">검증 설계</div>
                                    <div className="font-black text-blue-600">RCT</div>
                                    <div className="text-gray-600">자체 보고</div>
                                    <div className="text-gray-600 text-[16px]">혁신의료</div>
                                    <div className="text-gray-400 text-[16px]">없음</div>
                                </div>
                                <div className="grid grid-cols-[1fr_0.8fr_1fr_0.8fr_1fr_1fr_1fr] border-b border-indigo-100 p-3 text-[16px] items-center text-center bg-gray-50/30">
                                    <div className="bg-gray-50 text-blue-600 rounded text-[16px] py-1 font-mono font-bold">TRL 7~8</div>
                                    <div className="text-blue-600 font-black flex items-center justify-center gap-1"><i className="fa-solid fa-play text-[16px]"></i> 현재</div>
                                    <div className="border-l border-indigo-100 pl-2 font-bold text-gray-700">시니어 UX</div>
                                    <div className="font-black text-blue-600 text-[16px]">◎</div>
                                    <div className="text-gray-400">✕</div>
                                    <div className="text-gray-600">○</div>
                                    <div className="text-gray-400">✕</div>
                                </div>
                                <div className="grid grid-cols-[1fr_0.8fr_1fr_0.8fr_1fr_1fr_1fr] p-3 text-[16px] items-center text-center">
                                    <div className="bg-gray-100 rounded text-[16px] py-1 font-mono text-gray-400">TRL 9+</div>
                                    <div className="text-gray-400 font-bold text-[16px]">목표</div>
                                    <div className="border-l border-gray-50 pl-2 font-bold text-gray-700">자체 데이터</div>
                                    <div className="font-black text-blue-600 word-keep text-[16px]">14만건</div>
                                    <div className="text-gray-400">-</div>
                                    <div className="text-gray-600 text-[16px]">200만건</div>
                                    <div className="text-gray-400">-</div>
                                </div>
                            </GlassCard>
                        </FadeIn>

                        <FadeIn delay={300}>
                            <h3 className="text-[20px] font-black text-gray-900 mb-4 flex items-center gap-2">
                                <i className="fa-solid fa-file-contract text-blue-600"></i> 특허 × 기술 매핑 (4건)
                            </h3>
                            <GlassCard className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden p-0">
                                <div className="grid grid-cols-[0.8fr_1fr_1.5fr_1.2fr] bg-gray-50 border-b border-gray-200 p-3 text-[16px] font-bold text-gray-600 text-center">
                                    <div>상태</div>
                                    <div>데이터 수집 →</div>
                                    <div>AI 평가 →</div>
                                    <div>서비스 제공</div>
                                </div>
                                
                                <div className="grid grid-cols-[0.8fr_1fr_1.5fr_1.2fr] border-b border-gray-100 p-3 text-[16px] items-center">
                                    <div className="text-center font-black text-blue-600 bg-gray-50 rounded py-1 mx-2">등록</div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                    <div className="text-center font-medium bg-gray-50 border border-indigo-100 rounded py-1 text-blue-600 text-[16px] word-keep mx-1">IRT 기반 우울·불안 평가</div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                </div>
                                <div className="grid grid-cols-[0.8fr_1fr_1.5fr_1.2fr] border-b border-gray-100 p-3 text-[16px] items-center">
                                    <div className="text-center font-black text-blue-600 bg-gray-50 rounded py-1 mx-2">등록</div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                    <div className="text-center font-medium bg-gray-50 border border-indigo-100 rounded py-1 text-blue-600 text-[16px] word-keep mx-1">활력 지수 획득</div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                </div>
                                <div className="grid grid-cols-[0.8fr_1fr_1.5fr_1.2fr] border-b border-gray-100 p-3 text-[16px] items-center">
                                    <div className="text-center font-bold text-blue-600 bg-gray-50 rounded py-1 mx-2">출원</div>
                                    <div className="text-center font-medium bg-gray-50 border border-indigo-100 rounded py-1 text-blue-600 text-[16px] word-keep mx-1">자서전적 기억 예측</div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                </div>
                                <div className="grid grid-cols-[0.8fr_1fr_1.5fr_1.2fr] p-3 text-[16px] items-center">
                                    <div className="text-center font-bold text-blue-600 bg-gray-50 rounded py-1 mx-2">출원</div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                    <div className="bg-gray-50 h-full rounded mx-1"></div>
                                    <div className="text-center font-medium bg-gray-50 border border-indigo-100 rounded py-1 text-blue-600 text-[16px] word-keep mx-1">노년기 마음돌봄 서비스</div>
                                </div>
                                
                                <div className="bg-gray-50 p-4 border-t border-gray-200">
                                    <p className="text-[16px] text-gray-700 leading-relaxed font-bold">
                                        <i className="fa-solid fa-lock text-blue-600 mr-2"></i> 추가 IP: SW 저작권 · 논문 출판 · <span className="text-blue-600 underline">14만건 영업비밀 (재현 불가)</span><br/>
                                        <i className="fa-solid fa-shield text-blue-600 mr-2 mt-2"></i> 방어: 특허 4건이 전 과정 커버 + 해외 PCT 출원 계획
                                    </p>
                                </div>
                            </GlassCard>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};
