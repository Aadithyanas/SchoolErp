const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix asChild and Button in DropdownMenuTrigger
  content = content.replace(
    /<DropdownMenuTrigger asChild>\s*<Button variant="ghost" className="h-8 w-8 p-0">\s*<span className="sr-only">Open menu<\/span>\s*<MoreHorizontal className="h-4 w-4" \/>\s*<\/Button>\s*<\/DropdownMenuTrigger>/g,
    `<DropdownMenuTrigger className="h-8 w-8 p-0 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>`
  );

  // Fix MenuGroup for Label
  content = content.replace(
    /<DropdownMenuLabel>Actions<\/DropdownMenuLabel>/g,
    `<DropdownMenuGroup><DropdownMenuLabel>Actions</DropdownMenuLabel></DropdownMenuGroup>`
  );

  // Add DropdownMenuGroup to imports if DropdownMenuLabel is imported
  if (content.includes('DropdownMenuLabel') && !content.includes('DropdownMenuGroup')) {
    content = content.replace(
      /DropdownMenuLabel,/,
      `DropdownMenuLabel,
  DropdownMenuGroup,`
    );
  }

  fs.writeFileSync(filePath, content);
}

const dashboardDir = path.join(__dirname, '../app/(dashboard)');
const subdirs = ['school-admin/students', 'school-admin/teachers', 'school-admin/staff', 'school-admin/classes', 'school-admin/fees', 'school-admin/books'];

subdirs.forEach(subdir => {
  replaceInFile(path.join(dashboardDir, subdir, 'columns.tsx'));
});

// Also fix DashboardLayout
const layoutPath = path.join(__dirname, '../components/layouts/DashboardLayout.tsx');
if (fs.existsSync(layoutPath)) {
  let layoutContent = fs.readFileSync(layoutPath, 'utf8');
  layoutContent = layoutContent.replace(
    /<DropdownMenuTrigger asChild>\s*<Button variant="ghost" className="relative h-8 w-8 rounded-full">\s*<Avatar className="h-8 w-8">/g,
    `<DropdownMenuTrigger className="relative h-8 w-8 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-accent hover:text-accent-foreground inline-flex items-center justify-center">
                <Avatar className="h-8 w-8">`
  );
  layoutContent = layoutContent.replace(
    /<\/Avatar>\s*<\/Button>\s*<\/DropdownMenuTrigger>/g,
    `</Avatar>
              </DropdownMenuTrigger>`
  );
  
  layoutContent = layoutContent.replace(
    /<DropdownMenuLabel className="font-normal">\s*<div className="flex flex-col space-y-1">\s*<p className="text-sm font-medium leading-none">\{user\?.name \|\| 'Guest'\}<\/p>\s*<p className="text-xs leading-none text-muted-foreground">\s*\{user\?.email \|\| 'Not logged in'\}\s*<\/p>\s*<\/div>\s*<\/DropdownMenuLabel>/g,
    `<DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.name || 'Guest'}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email || 'Not logged in'}
                    </p>
                  </div>
                </DropdownMenuLabel>
                </DropdownMenuGroup>`
  );

  if (layoutContent.includes('DropdownMenuLabel') && !layoutContent.includes('DropdownMenuGroup')) {
    layoutContent = layoutContent.replace(
      /DropdownMenuLabel,/,
      `DropdownMenuLabel,
  DropdownMenuGroup,`
    );
  }

  fs.writeFileSync(layoutPath, layoutContent);
}

console.log('Fixed DropdownMenu hydration and menu group errors.');
