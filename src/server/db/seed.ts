import { db } from "./index";
import { category } from "./schema";

const categories = [
  { name: "Technology",    slug: "technology"    },
  { name: "Programming",   slug: "programming"   },
  { name: "Design",        slug: "design"        },
  { name: "Business",      slug: "business"      },
  { name: "Science",       slug: "science"       },
  { name: "Health",        slug: "health"        },
  { name: "Politics",      slug: "politics"      },
  { name: "Culture",       slug: "culture"       },
  { name: "Education",     slug: "education"     },
  { name: "Entertainment", slug: "entertainment" },
];

async function seed() {
  console.log("Seeding categories...");
  await db
    .insert(category)
    .values(categories.map((c) => ({ ...c, id: crypto.randomUUID() })))
    .onConflictDoNothing();
  console.log("Done.");
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});