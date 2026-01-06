import os

def document_codebase(root_dir, output_file, exclude_dirs=None, exclude_files=None):
    if exclude_dirs is None:
        exclude_dirs = {'.git', 'node_modules', '__pycache__', 'dist', 'build', '.next', '.venv', 'venv', 'env'}
    if exclude_files is None:
        exclude_files = {'.DS_Store', 'package-lock.json', 'bun.lockb', 'document_codebase.py', output_file}

    with open(output_file, 'w', encoding='utf-8') as f:
        # 1. Write the structure
        f.write("# Codebase Structure\n\n")
        for root, dirs, files in os.walk(root_dir):
            # Filter directories in-place
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            level = root.replace(root_dir, '').count(os.sep)
            indent = ' ' * 4 * level
            f.write(f"{indent}{os.path.basename(root)}/\n")
            sub_indent = ' ' * 4 * (level + 1)
            for file in files:
                if file not in exclude_files:
                    f.write(f"{sub_indent}{file}\n")
        
        f.write("\n" + "="*50 + "\n\n")
        f.write("# File Contents\n\n")

        # 2. Write the contents
        for root, dirs, files in os.walk(root_dir):
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            for file in files:
                if file in exclude_files:
                    continue
                
                file_path = os.path.join(root, file)
                relative_path = os.path.relpath(file_path, root_dir)
                
                f.write(f"## File: {relative_path}\n")
                f.write("```\n")
                try:
                    with open(file_path, 'r', encoding='utf-8') as code_f:
                        f.write(code_f.read())
                except Exception as e:
                    f.write(f"Error reading file: {e}\n")
                f.write("\n```\n\n")

if __name__ == "__main__":
    current_directory = os.getcwd()
    output_filename = "codebase_documentation.md"
    print(f"Documenting codebase in {current_directory}...")
    document_codebase(current_directory, output_filename)
    print(f"Documentation generated: {output_filename}")
