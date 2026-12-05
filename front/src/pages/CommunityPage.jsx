import { FiUsers } from 'react-icons/fi';
import { CommunityDirectory } from '../components/Social/CommunityDirectory';

export const CommunityPage = () => {
    return (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-primary tracking-tight inline-flex items-center gap-2.5">
                    <FiUsers className="text-brand-text shrink-0" aria-hidden="true" />
                    <span>Comunidad Frankenstein</span>
                </h1>
                <p className="text-sm text-ink-secondary mt-1.5 max-w-xl leading-relaxed">
                    Descubre estudiantes, expertos y empresas. Conéctate con otros creadores, síguelos para convertiros en amigos y envíales mensajes directos.
                </p>
            </div>

            <CommunityDirectory />
        </main>
    );
};
