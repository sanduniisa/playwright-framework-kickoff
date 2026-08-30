# Todo Management Test Plan

### 1. Todo Management Tests
**Seed:** `tests/seed.spec.ts`

#### 1.1 Add a single todo item
**Steps:**
1. Navigate to TodoMVC home page
2. Fill the input with "Buy groceries"
3. Press Enter
4. Verify "Buy groceries" appears in the todo list
5. Verify the count shows "1 item left"

#### 1.2 Add multiple todo items
**Steps:**
1. Navigate to TodoMVC home page
2. Add "Buy groceries", "Walk the dog", "Read a book"
3. Verify all three items are visible
4. Verify the count shows "3 items left"

#### 1.3 Complete a todo item
**Steps:**
1. Navigate to TodoMVC home page
2. Add "Buy groceries" and "Walk the dog"
3. Click the toggle checkbox for "Buy groceries"
4. Verify "Buy groceries" appears with strikethrough
5. Verify the count shows "1 item left"

#### 1.4 Delete a todo item
**Steps:**
1. Navigate to TodoMVC home page
2. Add "Buy groceries"
3. Hover over "Buy groceries" to reveal the delete button
4. Click the delete button
5. Verify the todo list is empty

#### 1.5 Filter active items
**Steps:**
1. Navigate to TodoMVC home page
2. Add "Buy groceries" and "Walk the dog"
3. Complete "Buy groceries"
4. Click the "Active" filter
5. Verify only "Walk the dog" is visible

#### 1.6 Filter completed items
**Steps:**
1. Navigate to TodoMVC home page
2. Add "Buy groceries" and "Walk the dog"
3. Complete "Buy groceries"
4. Click the "Completed" filter
5. Verify only "Buy groceries" is visible

#### 1.7 Clear completed
**Steps:**
1. Navigate to TodoMVC home page
2. Add two items and complete one
3. Click the "Clear completed" button
4. Verify only the active item remains
