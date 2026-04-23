const fs = require('fs');
const path = require('path');

const files = ['bangalore.html', 'delhi.html', 'hyderabad.html', 'jaipur.html', 'jodhpur.html', 'pune.html', 'udaipur.html'];

const altMapping = {
    // Tech
    'Tech': 'assets/cat_tech.png',
    'Startups': 'assets/cat_tech.png',
    'Design': 'assets/cat_tech.png',
    'Code': 'assets/cat_tech.png',
    'Web': 'assets/cat_tech.png',
    'Startup': 'assets/cat_tech.png',
    
    // Food
    'Food': 'assets/cat_food.png',
    'Breakfast': 'assets/cat_food.png',
    'Coffee': 'assets/cat_food.png',
    'Baking': 'assets/cat_food.png',
    
    // Outdoors
    'Outdoors': 'assets/cat_outdoors.png',
    'Running': 'assets/cat_outdoors.png',
    'Runners': 'assets/cat_outdoors.png',
    'Hiking': 'assets/cat_outdoors.png',
    'Trekking': 'assets/cat_outdoors.png',
    'Walks': 'assets/cat_outdoors.png',
    'Lake Trails': 'assets/cat_outdoors.png',
    
    // Sports
    'Sports': 'assets/cat_sports.png',
    'Cycling': 'assets/cat_sports.png',
    'Badminton': 'assets/cat_sports.png',
    'Football': 'assets/cat_sports.png',
    
    // Arts
    'Arts': 'assets/cat_arts.png',
    'Art': 'assets/cat_arts.png',
    'Photo': 'assets/cat_arts.png',
    'Photography': 'assets/cat_arts.png',
    'Music': 'assets/cat_arts.png',
    'Writers': 'assets/cat_arts.png',
    'History': 'assets/cat_arts.png',
    'Culture': 'assets/cat_arts.png',
    'Movies': 'assets/cat_arts.png',
    
    // Social
    'Social': 'assets/cat_social.png',
    'Social Club': 'assets/cat_social.png',
    'Networking': 'assets/cat_social.png',
    'Events': 'assets/cat_social.png',
    'Games': 'assets/cat_social.png',
    'Board Games': 'assets/cat_social.png',
    'Pets': 'assets/cat_social.png',
    
    // Books
    'Books': 'assets/cat_books.png',
    'Reading': 'assets/cat_books.png',
    'Discussion': 'assets/cat_books.png',
};

const defaultImage = 'assets/cat_social.png';

for (const file of files) {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Regex to find <img src="..." class="community-card-banner" alt="AltText">
        content = content.replace(/<img\s+src="[^"]+"\s+class="community-card-banner"\s+alt="([^"]+)">/g, (match, altText) => {
            const replacementImage = altMapping[altText] || defaultImage;
            return `<img src="${replacementImage}" class="community-card-banner" alt="${altText}">`;
        });
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${file}`);
    }
}
