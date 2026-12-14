const fs = require('fs');
const indexContent = fs.readFileSync('index.html', 'utf8');

const galleryHtml = `    <!-- GALERIJA SEKCIJA -->
    <section id="galerija" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <span class="text-brand-600 font-bold uppercase tracking-wider text-xs bg-brand-100 px-3 py-1 rounded-full">Galerija</span>
                <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">Naš vozni park i skladište u slikama</h2>
                <p class="text-gray-600 mt-2">Pogledajte dio naših modernih hladnjača, tegljača i skladišnih prostora u Našicama.</p>
                <div class="w-20 h-1.5 bg-brand-600 mx-auto mt-4 rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div class="overflow-hidden rounded-2xl shadow-md border border-gray-100 group bg-gray-50">
                    <img src="assets/images/gallery/vozni-park-balog-d-o-o-nasice-1736EA079-BBF6-A6AE-3AF3-D51902C2BB9C.jpg" alt="Vozni park Balog" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
                    <div class="p-4 bg-white"><h4 class="font-bold text-gray-900 text-sm">Vozni park Balog d.o.o. Našice</h4></div>
                </div>
                <div class="overflow-hidden rounded-2xl shadow-md border border-gray-100 group bg-gray-50">
                    <img src="assets/images/gallery/image1-1B9BA9232-DE6D-7503-0D70-B5BD17ABC407.jpg" alt="Kamion Balog" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
                    <div class="p-4 bg-white"><h4 class="font-bold text-gray-900 text-sm">Transportna kompozicija</h4></div>
                </div>
                <div class="overflow-hidden rounded-2xl shadow-md border border-gray-100 group bg-gray-50">
                    <img src="assets/images/gallery/vozni-park-balog-d-o-o-nasice-31FEEFDB2-DF0A-C640-1BBE-81E1A3D64838.jpg" alt="Hladnjača Schmitz" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
                    <div class="p-4 bg-white"><h4 class="font-bold text-gray-900 text-sm">Poluprikolica hladnjača</h4></div>
                </div>
                <div class="overflow-hidden rounded-2xl shadow-md border border-gray-100 group bg-gray-50">
                    <img src="assets/images/gallery/vozni-park-balog-d-o-o-nasice-2B1E22533-2811-EB5E-40C6-395FD92763E1.jpg" alt="Vozni park" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
                    <div class="p-4 bg-white"><h4 class="font-bold text-gray-900 text-sm">Flota teretnih vozila</h4></div>
                </div>
                <div class="overflow-hidden rounded-2xl shadow-md border border-gray-100 group bg-gray-50">
                    <img src="assets/images/gallery/skladiste-balog-d-o-o-nasice-37C74D821-5DFF-D8A6-0EE2-745CCF171CE3.jpg" alt="Skladište Našice" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
                    <div class="p-4 bg-white"><h4 class="font-bold text-gray-900 text-sm">Skladište i distribucija Našice</h4></div>
                </div>
                <div class="overflow-hidden rounded-2xl shadow-md border border-gray-100 group bg-gray-50">
                    <img src="assets/images/gallery/skladiste-balog-d-o-o-nasice-2A60DA93D-CDDD-53F7-8DC5-E50F5B69B71E.jpg" alt="Skladište unutrašnjost" class="w-full h-64 object-cover group-hover:scale-105 transition duration-500">
                    <div class="p-4 bg-white"><h4 class="font-bold text-gray-900 text-sm">Skladišni prostori i palete</h4></div>
                </div>
            </div>
        </div>
    </section>`;

const updated = indexContent.replace('    <!-- ZAPOŠLJAVANJE SECTION -->', galleryHtml + '\n    <!-- ZAPOŠLJAVANJE SECTION -->');
fs.writeFileSync('index.html', updated, 'utf8');
console.log('Successfully updated index.html with gallery!');
