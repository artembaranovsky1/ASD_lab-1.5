import {Student, students} from "./task-1";

class BSTNode {
    student: Student;
    key: string;
    left: BSTNode | null = null;
    right: BSTNode | null = null;

    constructor(student: Student) {
        this.student = student;
        this.key = student.LastName;
    }
}

class BST {
    root: BSTNode | null = null;

    insert(student: Student) {
        const newNode = new BSTNode(student);

        if (!this.root) {
            this.root = newNode;
            return;
        }

        let current = this.root;

        while (true) {
            if (newNode.key < current.key) {
                if (!current.left) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else {
                if (!current.right) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
        }
    }

    search(key: string): BSTNode | null {
        let current = this.root;

        while (current) {
            if (key === current.key) {
                return current;
            }

            if (key < current.key) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        return null;
    }

    rotateLeft(node: BSTNode): BSTNode {
        if (!node.right) return node;

        const newRoot = node.right;
        node.right = newRoot.left;
        newRoot.left = node;

        return newRoot;
    }

    rotateRight(node: BSTNode): BSTNode {
        if (!node.left) return node;

        const newRoot = node.left;
        node.left = newRoot.right;
        newRoot.right = node;

        return newRoot;
    }
}


const tree = new BST();

students.forEach(student => {
    tree.insert(student);
});

const searchKey = "Petrenko";

const foundNode = tree.search(searchKey);

if (foundNode) {
    console.log("Знайдений студент:");
    console.log(foundNode.student);
} else {
    console.log("Студента не знайдено");
}