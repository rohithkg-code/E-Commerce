Feature: E-Commerce Product Showcase
  As a customer
  I want to browse and purchase products
  So that I can shop online

  Scenario: Display products on homepage
    Given I am on the homepage
    Then I should see at least 10 products displayed
    And each product should have an image, name, price, and rating

  Scenario: Add product to cart
    Given I am on the homepage
    When I click "Add to Cart" on a product
    Then the cart badge should show 1 item
    And the cart sidebar should open automatically

  Scenario: View cart items
    Given I have added a product to the cart
    When I view the cart
    Then I should see the product in the cart
    And I should see the correct quantity and price

  Scenario: Increase product quantity in cart
    Given I have a product in the cart
    When I click the increase quantity button
    Then the quantity should increase by 1
    And the cart total should update correctly

  Scenario: Decrease product quantity in cart
    Given I have a product with quantity 2 in the cart
    When I click the decrease quantity button
    Then the quantity should decrease by 1
    And the cart total should update correctly

  Scenario: Remove product from cart
    Given I have a product in the cart
    When I click the remove button
    Then the product should be removed from the cart
    And the cart should show as empty if no other items exist

  Scenario: Filter products by category
    Given I am on the homepage
    When I select "Electronics" from the category filter
    Then I should only see products in the Electronics category
    And the product count should update correctly

  Scenario: Search for products
    Given I am on the homepage
    When I search for "laptop"
    Then I should see products matching "laptop" in the results
    And the product count should show the filtered count

  Scenario: Sort products by price low to high
    Given I am on the homepage
    When I select "Price: Low to High" from the sort dropdown
    Then products should be sorted by price in ascending order

  Scenario: Sort products by price high to low
    Given I am on the homepage
    When I select "Price: High to Low" from the sort dropdown
    Then products should be sorted by price in descending order

  Scenario: Cart persistence with localStorage
    Given I have added products to the cart
    When I refresh the page
    Then the cart should still contain the same products
    And the cart count should remain the same

  Scenario: Responsive design on mobile
    Given I am on the homepage with mobile viewport
    Then the layout should adapt to mobile screen size
    And the cart sidebar should fill the entire screen width

  Scenario: Empty cart state
    Given I am on the homepage
    When I open the cart without adding any products
    Then I should see an empty cart message
    And I should see "Add some products to get started" text
