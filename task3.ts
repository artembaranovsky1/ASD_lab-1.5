import { Student, students } from "./task-1";

class BSTNode {
    student: Student;
    key: string;
    size: number = 1;

    left: BSTNode | null = null;
    right: BSTNode | null = null;

    constructor(student: Student) {
        this.student = student;
        this.key = student.LastName;
    }
}

class BST {
    root: BSTNode | null = null;

    size(node: BSTNode | null): number {
        return node ? node.size : 0;
    }

    fixSize(node: BSTNode) {
        node.size = this.size(node.left) + this.size(node.right) + 1;
    }

    insert(student: Student) {
        this.root = this.insertR(this.root, student);
    }

    insertR(node: BSTNode | null, student: Student): BSTNode {
        if (!node) {
            return new BSTNode(student);
        }

        const N = node.size;

        if (Math.random() < 1 / (N + 1)) {
            return this.insertRoot(node, student);
        }

        if (student.LastName < node.key) {
            node.left = this.insertR(node.left, student);
        } else {
            node.right = this.insertR(node.right, student);
        }

        this.fixSize(node);
        return node;
    }

    insertRoot(node: BSTNode | null, student: Student): BSTNode {
        if (!node) {
            return new BSTNode(student);
        }

        if (student.LastName < node.key) {
            node.left = this.insertRoot(node.left, student);
            node = this.rotateRight(node);
        } else {
            node.right = this.insertRoot(node.right, student);
            node = this.rotateLeft(node);
        }

        this.fixSize(node);
        return node;
    }

    rotateLeft(node: BSTNode): BSTNode {
        if (!node.right) return node;

        const newRoot = node.right;
        node.right = newRoot.left;
        newRoot.left = node;

        this.fixSize(node);
        this.fixSize(newRoot);

        return newRoot;
    }

    rotateRight(node: BSTNode): BSTNode {
        if (!node.left) return node;

        const newRoot = node.left;
        node.left = newRoot.right;
        newRoot.right = node;

        this.fixSize(node);
        this.fixSize(newRoot);

        return newRoot;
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
}

const tree = new BST();

students.forEach(student => {
    tree.insert(student);
});

const searchKey = "Kozak";

const foundNode = tree.search(searchKey);

if (foundNode) {
    console.log("Знайдений студент:");
    console.log(foundNode.student);
} else {
    console.log("Студента не знайдено");
}