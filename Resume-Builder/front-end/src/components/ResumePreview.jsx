
import React, { useEffect, useRef, useState } from 'react';

import MinimalImageTemplate from './templates/MinimalImageTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import AtsTemplate from './templates/AtsTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';
import ElegantTemplate from './templates/ElegantTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import DeveloperTemplate from './templates/DeveloperTemplate';
import TwoColumnTemplate from './templates/TwoColumnTemplate';
import InfographicTemplate from './templates/InfographicTemplate';
import ProfessionalDarkTemplate from './templates/ProfessionalDarkTemplate';
import MinimalBeigeTemplate from './templates/MinimalBeigeTemplate';
import ModernGreenTemplate from './templates/ModernGreenTemplate';
import ModernOrangeTemplate from './templates/ModernOrangeTemplate';
import AcademicTemplate from './templates/AcademicTemplate';
import CompactTemplate from './templates/CompactTemplate';
import GradientTemplate from './templates/GradientTemplate';
import TimelineTemplate from './templates/TimelineTemplate';
import ProfessionalPhotoTemplate from './templates/ProfessionalPhotoTemplate';

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

const ResumePreview = ({ data, templates, accentColor, classes = '' }) => {

    const containerRef = useRef(null);
    const previewRef = useRef(null);

    const [scale, setScale] = useState(1);
    const [previewHeight, setPreviewHeight] = useState(A4_HEIGHT);

    useEffect(() => {

        if (!containerRef.current || !previewRef.current) return;

        const updateSize = () => {
            if (!containerRef.current || !previewRef.current) return;

            const availableWidth = containerRef.current.clientWidth;

            if (!availableWidth) return;

            const newScale = Math.min(1, availableWidth / A4_WIDTH);

            setScale(newScale);

            const contentHeight = previewRef.current.scrollHeight;

            setPreviewHeight(contentHeight * newScale);
        };

        updateSize();

        const observer = new ResizeObserver(() => {
            updateSize();
        });

        observer.observe(containerRef.current);
        observer.observe(previewRef.current);

        window.addEventListener('resize', updateSize);

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updateSize);
        };

    }, [data, templates, accentColor]);

    const renderTemplates = () => {
        switch (templates) {
            case 'modern':
                return <ModernTemplate data={data} accentColor={accentColor} />;

            case 'minimal':
                return <MinimalTemplate data={data} accentColor={accentColor} />;

            case 'minimal-image':
                return <MinimalImageTemplate data={data} accentColor={accentColor} />;

            case 'ats':
                return <AtsTemplate data={data} accentColor={accentColor} />;

            case 'executive':
                return <ExecutiveTemplate data={data} accentColor={accentColor} />;

            case 'elegant':
                return <ElegantTemplate data={data} accentColor={accentColor} />;

            case 'creative':
                return <CreativeTemplate data={data} accentColor={accentColor} />;

            case 'developer':
                return <DeveloperTemplate data={data} accentColor={accentColor} />;

            case 'twoColumn':
                return <TwoColumnTemplate data={data} accentColor={accentColor} />;

            case 'infographic':
                return <InfographicTemplate data={data} accentColor={accentColor} />;

            case 'professionalDark':
                return <ProfessionalDarkTemplate data={data} accentColor={accentColor} />;

            case 'minimalBeige':
                return <MinimalBeigeTemplate data={data} accentColor={accentColor} />;

            case 'modernGreen':
                return <ModernGreenTemplate data={data} accentColor={accentColor} />;

            case 'modernOrange':
                return <ModernOrangeTemplate data={data} accentColor={accentColor} />;

            case 'academic':
                return <AcademicTemplate data={data} accentColor={accentColor} />;

            case 'compact':
                return <CompactTemplate data={data} accentColor={accentColor} />;

            case 'gradient':
                return <GradientTemplate data={data} accentColor={accentColor} />;

            case 'timeline':
                return <TimelineTemplate data={data} accentColor={accentColor} />;

            case 'professionalPhoto':
                return <ProfessionalPhotoTemplate data={data} accentColor={accentColor} />;

            default:
                return <ClassicTemplate data={data} accentColor={accentColor} />;
        }
    };

    return (
        <div
            ref={containerRef}
            className="resume-preview-container w-full min-w-0 max-w-full bg-gray-100"
            style={{
                height: `${previewHeight}px`,
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            <div
                ref={previewRef}
                id="resume-preview"
                className={
                    "border border-gray-200 print:shadow-none print:border-none " +
                    classes
                }
                style={{
                    width: `${A4_WIDTH}px`,
                    minHeight: `${A4_HEIGHT}px`,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                    boxSizing: 'border-box'
                }}
            >
                {renderTemplates()}
            </div>

            <style>{`
                @page {
                    size: A4;
                    margin: 0;
                }

                @media print {

                    * {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                        color-adjust: exact !important;
                    }

                    html, body {
                        width: 100%;
                        height: auto;
                        margin: 0;
                        padding: 0;
                        overflow: visible;
                        background: white;
                    }

                    .resume-preview-container {
                        height: auto !important;
                        overflow: visible !important;
                        position: static !important;
                        width: 100% !important;
                    }

                    body *:not(#resume-preview, #resume-preview *) {
                        visibility: hidden;
                    }

                    #resume-preview,
                    #resume-preview * {
                        visibility: visible;
                    }

                    #resume-preview {
                        position: absolute;
                        inset: 0;
                        width: 210mm !important;
                        min-height: 297mm;
                        height: auto;
                        margin: 0;
                        padding: 15mm 10mm 10mm 10mm;
                        overflow: visible;
                        border: none;
                        box-shadow: none;
                        box-sizing: border-box;
                        transform: none !important;
                    }

                    .resume-section {
                        break-inside: avoid;
                    }

                    h1, h2, h3 {
                        break-after: avoid;
                    }
                }
            `}</style>
        </div>
    );
};

export default ResumePreview;
