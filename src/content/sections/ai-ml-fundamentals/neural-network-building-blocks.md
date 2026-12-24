---
title: Building blocks of neural networks
level: associate
order: 50
facts:
  - id: nonlinear
    text: Activation functions are important in a neural network because they let the model represent non-linear relationships between inputs and outputs.
    source: https://aws.amazon.com/blogs/machine-learning/introducing-gluon-an-easy-to-use-programming-interface-for-flexible-deep-learning/
  - id: debugger-rules
    text: SageMaker Debugger built-in rules detect saturated tanh and sigmoid activation layers, inactive (dead) ReLU units and gradients that become extremely small.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-built-in-rules.html
  - id: debugger-closed
    text: "As of December 2026, SageMaker Debugger takes no new customers, and AWS points to MLflow, TensorBoard and CloudWatch as replacements."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-availability-change.html
  - id: softmax
    text: The softmax function normalizes the raw scores of the last layer into a probability distribution over the classes.
    source: https://aws.amazon.com/what-is/transformers-in-artificial-intelligence/
  - id: sigmoid
    text: The logistic (sigmoid) function returns only values between 0 and 1, which a binary decision rounds or compares with a threshold.
    source: https://aws.amazon.com/what-is/logistic-regression/
  - id: multi-label-outputs
    text: A multi-label image problem with 14 possible diseases is modeled as 14 binary outputs, one for the presence of each.
    source: https://aws.amazon.com/blogs/machine-learning/classifying-high-resolution-chest-x-ray-medical-images-with-amazon-sagemaker/
  - id: losses
    text: "SageMaker AI linear learner can optimize continuous objectives such as mean square error, cross entropy loss and absolute error."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/linear-learner.html
  - id: residual
    text: Residual connections help gradients flow during training and let a network learn identity mappings when extra depth is not needed.
    source: https://aws.amazon.com/blogs/machine-learning/build-an-explainable-next-best-product-recommendation-system-for-banking-on-aws/
  - id: batch-norm
    text: In a very deep residual network with exploding gradients, adding batch normalization before the addition layers was used to stabilize training.
    source: https://aws.amazon.com/blogs/machine-learning/automating-complex-deep-learning-model-training-using-amazon-sagemaker-debugger-and-aws-step-functions/
  - id: cnn-local
    text: CNNs are designed for grid-like data such as images; convolutional layers apply filters across the input to capture local patterns, from edges in early layers to objects in deeper ones.
    source: https://aws.amazon.com/what-is/transformers-in-artificial-intelligence/
  - id: sequence
    text: An RNN processes data sequentially and LSTM is an RNN variant with gated memory cells for a longer span, while transformers use self-attention to process a sequence in parallel and train in less time than an RNN.
    source: https://aws.amazon.com/what-is/recurrent-neural-network/
  - id: transfer
    text: In SageMaker AI image classification transfer learning, the network starts from pre-trained weights and only the top fully connected layer is random, then the network is fine-tuned, which works with a smaller dataset.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/IC-HowItWorks.html
  - id: vanishing
    text: "When gradients approach zero in training, the vanishing gradient problem, an RNN stops learning effectively and underfits."
    source: https://aws.amazon.com/what-is/recurrent-neural-network/
  - id: long-sequences
    text: "RNNs risk vanishing and exploding gradients on long sequences; an exploding gradient grows exponentially until the RNN is unstable."
    source: https://aws.amazon.com/what-is/recurrent-neural-network/
  - id: saturated
    text: "A tanh or sigmoid layer is saturated when its input is close to the maximum or minimum of the function; SageMaker Debugger derives its default limits from a vanishing gradient threshold."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/debugger-built-in-rules.html
cards:
  - id: ai-ml-fundamentals-031
    q: A neural network has many layers but no activation functions, and it cannot fit a curved relationship. What is missing?
    a: Non-linear activation functions. They are what let a network represent non-linear relationships, so more layers alone do not help.
    trap: true
    facts: [nonlinear]
  - id: ai-ml-fundamentals-032
    q: "A deep network with sigmoid hidden layers has stopped learning during SageMaker AI training. What can show whether those layers are saturated?"
    a: "For existing customers, the saturated activation rule of **SageMaker Debugger**. Other built-in rules find dead ReLU units and vanishing gradients.\nDebugger is closed to new customers, who inspect training in **TensorBoard** or **MLflow**."
    facts: [debugger-rules, debugger-closed]
  - id: ai-ml-fundamentals-034
    q: A neural network must put each photo into exactly one of ten classes. Which output function turns the last layer into class probabilities?
    a: Softmax. It normalizes the scores into one probability distribution over the classes.
    facts: [softmax]
  - id: ai-ml-fundamentals-035
    q: A neural network must tag one image with any number of 8 independent labels. Should a single softmax over the 8 labels be the output?
    a: "No. Use one binary (sigmoid) output per label, each between 0 and 1.\nSoftmax shares one distribution across the classes, so the labels compete."
    trap: true
    facts: [multi-label-outputs, sigmoid, softmax]
  - id: ai-ml-fundamentals-036
    q: A neural network predicts a delivery time in minutes. Which kind of loss fits, cross-entropy or squared or absolute error?
    a: Mean squared error or absolute error, because the target is a number. Cross-entropy is for classes.
    facts: [losses]
  - id: ai-ml-fundamentals-037
    q: Which design element adds a layer's input to its output so that very deep networks still pass gradients back well?
    a: A residual (skip) connection. It also lets extra layers act as identity when they are not needed.
    facts: [residual]
  - id: ai-ml-fundamentals-038
    q: A very deep residual network has unstable, exploding gradients. Which added layer type is a known way to stabilize its training?
    a: Batch normalization.
    facts: [batch-norm]
  - id: ai-ml-fundamentals-040
    q: A team has only a few thousand labeled images for a new SageMaker AI image classifier. Train from random weights or use transfer learning?
    a: Transfer learning. It starts from pre-trained weights, replaces the top layer and fine-tunes, which works with less data.
    facts: [transfer]
  - id: ai-ml-fundamentals-091
    q: "A recurrent network trained on Amazon SageMaker AI underfits long sequences, and its gradients are close to zero. What is the problem called, and which designs help?"
    a: "**Vanishing gradients**.\nLSTM keeps a longer memory with gated cells, and a transformer does not depend on reading in order."
    facts: [vanishing, long-sequences, sequence]
---
A neural network is a stack of layers. Each layer weighs and sums its inputs, then an activation function bends the result, so the stack can learn curved and complex relationships.

### How it works

1. The input layer receives the features.
2. Hidden layers combine them with weights and apply a non-linear activation.
3. The output layer is shaped by the task.
4. A loss function measures the error, and training adjusts the weights to lower it.

| Task | Output | Loss |
|---|---|---|
| Yes or no | One sigmoid output | Binary cross-entropy |
| One class of many | Softmax | Categorical cross-entropy |
| Several labels at once | One sigmoid per label | Binary cross-entropy per label |
| A number | Linear (no squashing) | Squared or absolute error |

| Network | Fits |
|---|---|
| CNN | Images: local patterns found by filters |
| RNN, LSTM | Sequences read in order |
| Transformer | Sequences processed in parallel with attention |

### Exam cues

- If the question says sigmoid or tanh layers may be stuck during training, think a saturated activation check: a SageMaker Debugger rule for existing customers, TensorBoard or MLflow for new ones.
- If the question says gradients near zero and poor learning on long sequences, think vanishing gradients, because RNNs are at risk there. LSTM or a transformer fits better.
- If the question says several labels per item, think one sigmoid per label, because softmax makes classes compete.
- If the question says very deep network, think residual connections and batch normalization, because they help training stay stable.
- If the question says few labeled images, think transfer learning, because the lower layers already learned useful features.

### Remember

- The task decides the output layer.
- SageMaker Debugger rules catch saturation, dead ReLU and vanishing gradients. Debugger is closed to new customers.
- Saturated sigmoid and tanh layers are linked to vanishing gradients.
- Vanishing gradients cause underfitting; exploding gradients make training unstable.
- Transfer learning keeps learned weights and replaces the last layer.

> **Trap:** More layers without a non-linear activation do not let a network learn curved relationships.
