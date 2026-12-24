---
title: Built-in algorithms for text and images
level: associate
order: 70
facts:
  - id: blazing-modes
    text: SageMaker AI BlazingText offers Word2vec, which learns word embeddings without labels, and supervised text classification.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: blazing-format
    text: "BlazingText expects a text file with one sentence per line and space-separated tokens; in supervised file mode each label carries the __label__ prefix."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: blazing-scale
    text: BlazingText trains across multiple CPU instances only with batch_skipgram Word2vec; supervised classification has no multiple CPU instance mode.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: object2vec
    text: Object2Vec learns embeddings of pairs of objects, such as sentence and sentence or product and product, preserving how the pair relates.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/object2vec.html
  - id: seq2seq
    text: Sequence-to-Sequence is supervised, for translation or summarization; it expects recordIO-protobuf with integer tokens plus vocabulary files, and trains on GPU instances on one machine.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/seq-2-seq.html
  - id: topics
    text: LDA and Neural Topic Model (NTM) are unsupervised algorithms that find topics in documents; you choose the number of topics, not the topics themselves.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ntm.html
  - id: vision-tasks
    text: Image classification labels whole images, object detection locates each object with a bounding box, and semantic segmentation gives every pixel a class label.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/semantic-segmentation.html
  - id: image-inputs
    text: The MXNet image classification and object detection algorithms read RecordIO or JPG and PNG image files, and train on GPU instances.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-vision.html
  - id: transfer
    text: In image classification transfer learning mode, the network starts from pre-trained weights, so training can work with a smaller dataset than full training.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/IC-HowItWorks.html
  - id: comprehend
    text: Amazon Comprehend offers pre-trained NLP models for insights from documents, and you can also train custom models.
    source: https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html
  - id: rekognition
    text: Amazon Rekognition needs no machine learning expertise, and Rekognition Custom Labels identifies objects specific to your business.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html
  - id: tf-vision
    text: "Image classification and object detection also have TensorFlow versions, which fine-tune pre-trained TensorFlow models on your images."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-vision.html
  - id: vision-scale
    text: "The TensorFlow vision algorithms use several GPUs only within one instance, and semantic segmentation trains on a single GPU instance."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-vision.html
cards:
  - id: ai-ml-fundamentals-051
    q: A SageMaker AI team must classify millions of short support messages into categories, fast. Which built-in algorithm and mode fit?
    a: BlazingText in supervised mode, its text classification mode.
    facts: [blazing-modes]
  - id: ai-ml-fundamentals-052
    q: How must a label be written in a SageMaker AI BlazingText supervised file-mode training line?
    a: "With the `__label__` prefix, in a file with one sentence per line and space-separated tokens."
    facts: [blazing-format]
  - id: ai-ml-fundamentals-054
    q: Which SageMaker AI algorithm learns embeddings from pairs, such as two sentences, to measure how they relate?
    a: Object2Vec.
    facts: [object2vec]
  - id: ai-ml-fundamentals-055
    q: A team wants to train its own translation model on SageMaker AI with a built-in algorithm. Which one, and what input does it expect?
    a: "Sequence-to-Sequence.\nIt expects recordIO-protobuf with integer tokens and vocabulary files."
    facts: [seq2seq]
  - id: ai-ml-fundamentals-056
    q: A team must find themes in unlabeled documents with a SageMaker AI built-in algorithm. Which options exist, and who decides the number of themes?
    a: LDA or Neural Topic Model. You set the number of topics; the algorithm finds them.
    facts: [topics]
  - id: ai-ml-fundamentals-057
    q: A SageMaker AI computer vision model must report where each part is in a photo, with boxes. Which task is it?
    a: Object detection. Classification labels the whole image, and segmentation labels each pixel.
    facts: [vision-tasks]
  - id: ai-ml-fundamentals-058
    q: A medical imaging model on SageMaker AI must outline the exact shape of a region. Object detection or semantic segmentation?
    a: Semantic segmentation. It classifies every pixel, while detection gives only rectangles.
    facts: [vision-tasks]
  - id: ai-ml-fundamentals-059
    q: A team wants to read sentiment from reviews and has no labeled data. Should it first train a SageMaker AI built-in algorithm?
    a: "No. Try Amazon Comprehend first, which has pre-trained models.\nA custom supervised algorithm would need labeled data and training."
    trap: true
    facts: [comprehend, blazing-modes]
  - id: ai-ml-fundamentals-087
    q: "A SageMaker AI Object Detection - TensorFlow job is slow on one GPU. Can a team add more GPU instances?"
    a: "No. Use one **larger instance with several GPUs**.\nThe TensorFlow version runs in parallel only inside a single instance."
    trap: true
    facts: [vision-scale]
---
These SageMaker AI algorithms cover language and vision when you have your own data. Check first whether a managed AI service already answers the question.

### How it works

1. Ask if Amazon Comprehend, Amazon Rekognition or a foundation model already solves it.
2. If not, pick the algorithm by the task and whether you have labels.
3. Prepare the input format the algorithm expects.
4. For images, start from pre-trained weights when data is limited.

| Need | Algorithm |
|---|---|
| Classify text | BlazingText supervised |
| Word embeddings | BlazingText Word2vec |
| Embeddings of pairs | Object2Vec |
| Translate or summarize | Sequence-to-Sequence |
| Find topics without labels | LDA, NTM |
| Label an image | Image classification |
| Boxes around objects | Object detection |
| Class for each pixel | Semantic segmentation |

### Exam cues

- If the question says labeled text and fast training, think BlazingText, because it is built for large text classification.
- If the question says similarity between pairs, think Object2Vec, because it embeds both sides.
- If the question says topics with no labels, think LDA or NTM, because they are unsupervised.
- If the question says where in the image, think object detection; if every pixel, think semantic segmentation.

### Remember

- BlazingText: one sentence per line, `__label__` prefix.
- Only `batch_skipgram` uses several CPU instances.
- Sequence-to-Sequence needs integer tokens and vocabulary files.
- TensorFlow vision algorithms fine-tune pre-trained models and scale over GPUs of one instance only.

> **Trap:** A built-in algorithm needs your data and compute. A managed service may already answer the question.
